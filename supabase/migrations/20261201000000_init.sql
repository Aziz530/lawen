-- Lawwen platform v1: initial schema.
-- Run once in the Supabase dashboard: SQL Editor > New query > paste this file > Run.
-- Safe defaults: every table has row level security on; only admins write catalog data;
-- codes are stored as SHA-256 hashes; content keys are readable only by the service role
-- (edge functions), never by the browser.

create extension if not exists pgcrypto with schema extensions;

-- ============================================================ helpers

create type public.app_role as enum ('user', 'admin');
create type public.pub_status as enum ('draft', 'published', 'archived');
create type public.code_status as enum ('unused', 'redeemed', 'revoked');
create type public.asset_kind as enum ('artwork', 'model', 'sound', 'print_pdf', 'bundle', 'other');
create type public.marker_corner as enum ('tl', 'tr', 'bl', 'br');

create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ============================================================ people

create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text,
  locale      text not null default 'fr' check (locale in ('en', 'fr', 'ar')),
  role        public.app_role not null default 'user',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

-- is_admin() is used by every policy below. security definer so it can read profiles
-- without recursing through the profiles policies.
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- Create a profile row for every new sign-up.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, locale)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    coalesce(nullif(new.raw_user_meta_data ->> 'locale', ''), 'fr')
  )
  on conflict (id) do nothing;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Users may edit their own name and language, never their role.
create or replace function public.protect_profile_role() returns trigger
language plpgsql as $$
begin
  -- current_user is anon/authenticated for API calls; the SQL editor runs as postgres.
  if new.role is distinct from old.role and current_user in ('anon', 'authenticated')
     and not public.is_admin() then
    raise exception 'only an admin can change roles';
  end if;
  return new;
end $$;
create trigger profiles_protect_role before update on public.profiles
  for each row execute function public.protect_profile_role();

-- ============================================================ catalog

-- A book = a printed coloring booklet sold with activation codes.
create table public.books (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title        jsonb not null,             -- {"en": "...", "fr": "...", "ar": "..."}
  description  jsonb not null default '{}',
  cover_path   text,                       -- storage: public/covers/...
  status       public.pub_status not null default 'draft',
  sort_order   int not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create trigger books_touch before update on public.books
  for each row execute function public.touch_updated_at();

-- An experience = one coloring page and the 3D character that comes out of it.
create table public.experiences (
  id            uuid primary key default gen_random_uuid(),
  book_id       uuid not null references public.books (id) on delete cascade,
  slug          text not null check (slug ~ '^[a-z0-9-]+$'),
  title         jsonb not null,
  tagline       jsonb not null default '{}',
  status        public.pub_status not null default 'draft',
  sort_order    int not null default 0,
  -- 'builtin' = one of the procedural characters shipped in the app (the 10 example pages);
  -- 'glb'     = an uploaded .glb model whose UV map is laid out on the page artwork.
  engine        text not null default 'glb' check (engine in ('builtin', 'glb')),
  builtin_key   text,                      -- e.g. 'camel' when engine = 'builtin'
  -- scale, position, rotation, mode ('stand' | 'flat'), color region, animation names,
  -- triggers ([{ "on": "tap" | "appear", "play": "jump", "sound": "roar.mp3" }]) ...
  settings      jsonb not null default '{}',
  version       int not null default 0,    -- bumped on every publish
  published_at  timestamptz,
  bundle_path   text,                      -- storage: bundles/<experience id>/<version>.bin (encrypted)
  print_pdf_path text,                     -- storage: print/<slug>-v<version>.pdf
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  unique (book_id, slug),
  check (engine <> 'builtin' or builtin_key is not null)
);
create index experiences_book_idx on public.experiences (book_id, sort_order);
create trigger experiences_touch before update on public.experiences
  for each row execute function public.touch_updated_at();

-- Every printed page carries 4 ArUco markers. A marker id belongs to one experience only,
-- so the app can tell pages apart. Publish assigns 4 free ids.
create table public.marker_assignments (
  marker_id      int primary key check (marker_id between 0 and 1023),
  experience_id  uuid not null references public.experiences (id) on delete cascade,
  corner         public.marker_corner not null,
  unique (experience_id, corner)
);

-- Files the admin uploaded for an experience (originals, kept private).
create table public.experience_assets (
  id             uuid primary key default gen_random_uuid(),
  experience_id  uuid not null references public.experiences (id) on delete cascade,
  kind           public.asset_kind not null,
  storage_path   text not null,
  file_name      text not null,
  mime_type      text,
  bytes          bigint,
  sha256         text,
  meta           jsonb not null default '{}',  -- e.g. animation names found in a .glb
  created_at     timestamptz not null default now()
);
create index experience_assets_exp_idx on public.experience_assets (experience_id);

-- One AES-256-GCM key per experience version. The bundle in storage is encrypted with it.
-- key_wrapped is the key encrypted with the CONTENT_MASTER_KEY secret of the edge functions,
-- so even a database dump does not reveal it. Only the service role can read this table.
create table public.content_keys (
  experience_id  uuid not null references public.experiences (id) on delete cascade,
  version        int not null,
  key_wrapped    text not null,
  created_at     timestamptz not null default now(),
  primary key (experience_id, version)
);

-- ============================================================ codes and devices

create table public.code_batches (
  id           uuid primary key default gen_random_uuid(),
  book_id      uuid not null references public.books (id) on delete restrict,
  name         text not null,
  quantity     int not null check (quantity between 1 and 50000),
  max_devices  int not null default 2 check (max_devices between 1 and 10),
  expires_at   timestamptz,
  export_path  text,                       -- storage: code-exports/<batch id>.csv (admin only)
  created_by   uuid references auth.users (id),
  created_at   timestamptz not null default now()
);

-- Codes are stored hashed. The plain codes exist only in the CSV export made at generation.
create table public.activation_codes (
  id           uuid primary key default gen_random_uuid(),
  batch_id     uuid not null references public.code_batches (id) on delete cascade,
  code_hash    text not null unique,       -- hex sha256 of the normalized code
  code_hint    text not null,              -- last 4 characters, to help support find a code
  status       public.code_status not null default 'unused',
  redeemed_by  uuid references auth.users (id),
  redeemed_at  timestamptz,
  created_at   timestamptz not null default now()
);
create index activation_codes_batch_idx on public.activation_codes (batch_id);
create index activation_codes_user_idx on public.activation_codes (redeemed_by);

-- A user owns a book once they redeemed one of its codes.
create table public.entitlements (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  book_id     uuid not null references public.books (id) on delete cascade,
  code_id     uuid not null unique references public.activation_codes (id),
  created_at  timestamptz not null default now(),
  unique (user_id, book_id)
);

-- A device = one install of the app. It makes an ECDH P-256 key pair in the browser
-- (private key non-extractable, kept in IndexedDB) and registers the public half here.
create table public.devices (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references auth.users (id) on delete cascade,
  public_key       jsonb not null,          -- JWK
  key_fingerprint  text not null unique,    -- hex sha256 of the public key
  label            text,                    -- "Samsung A14", shown in "my devices"
  platform         text check (platform in ('android', 'ios', 'web')),
  last_seen_at     timestamptz not null default now(),
  revoked_at       timestamptz,
  created_at       timestamptz not null default now()
);
create index devices_user_idx on public.devices (user_id);

-- Which devices a code is currently bound to. At most code_batches.max_devices active rows.
create table public.code_device_bindings (
  id           uuid primary key default gen_random_uuid(),
  code_id      uuid not null references public.activation_codes (id) on delete cascade,
  device_id    uuid not null references public.devices (id) on delete cascade,
  bound_at     timestamptz not null default now(),
  released_at  timestamptz
);
create unique index code_device_active_uq on public.code_device_bindings (code_id, device_id)
  where released_at is null;
create index code_device_code_idx on public.code_device_bindings (code_id) where released_at is null;

create table public.audit_events (
  id          bigint generated always as identity primary key,
  user_id     uuid references auth.users (id) on delete set null,
  kind        text not null,
  details     jsonb not null default '{}',
  created_at  timestamptz not null default now()
);
create index audit_events_user_idx on public.audit_events (user_id, created_at desc);

-- ============================================================ functions (called with supabase.rpc)

create or replace function public.normalize_code(p_code text) returns text
language sql immutable as $$
  select upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g'));
$$;

create or replace function public.hash_code(p_code text) returns text
language sql immutable set search_path = public, extensions as $$
  select encode(extensions.digest(public.normalize_code(p_code), 'sha256'), 'hex');
$$;

-- Admin: create a batch and its codes. Returns the plain codes ONCE (save them as CSV).
-- Format LW-XXXX-XXXX-XXXX, alphabet without 0/O/1/I/L.
create or replace function public.generate_code_batch(
  p_book_id uuid, p_name text, p_quantity int, p_max_devices int default 2, p_expires_at timestamptz default null)
returns table (batch_id uuid, code text)
language plpgsql security definer set search_path = public, extensions as $$
declare
  v_batch uuid;
  v_alpha constant text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  v_code text;
  v_bytes bytea;
  i int; j int;
begin
  if not public.is_admin() then raise exception 'admin only' using errcode = '42501'; end if;
  insert into public.code_batches (book_id, name, quantity, max_devices, expires_at, created_by)
  values (p_book_id, p_name, p_quantity, p_max_devices, p_expires_at, auth.uid())
  returning id into v_batch;
  i := 0;
  while i < p_quantity loop
    v_bytes := extensions.gen_random_bytes(12);
    v_code := '';
    for j in 0..11 loop
      v_code := v_code || substr(v_alpha, (get_byte(v_bytes, j) % length(v_alpha)) + 1, 1);
    end loop;
    v_code := 'LW-' || substr(v_code, 1, 4) || '-' || substr(v_code, 5, 4) || '-' || substr(v_code, 9, 4);
    begin
      insert into public.activation_codes (batch_id, code_hash, code_hint)
      values (v_batch, public.hash_code(v_code), right(v_code, 4));
      batch_id := v_batch; code := v_code;
      return next;
      i := i + 1;
    exception when unique_violation then
      -- astronomically rare collision: just draw again
    end;
  end loop;
  insert into public.audit_events (user_id, kind, details)
  values (auth.uid(), 'batch.generated', jsonb_build_object('batch_id', v_batch, 'quantity', p_quantity));
end $$;

-- User: redeem a code from the printed book. Gives the book to the signed-in user.
create or replace function public.redeem_code(p_code text)
returns table (book_id uuid, already_owned boolean)
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_code public.activation_codes%rowtype;
  v_batch public.code_batches%rowtype;
begin
  if v_uid is null then raise exception 'sign in first' using errcode = '42501'; end if;

  -- crude brute-force brake: 10 failed attempts per hour per user
  if (select count(*) from public.audit_events
      where user_id = v_uid and kind = 'code.failed' and created_at > now() - interval '1 hour') >= 10 then
    raise exception 'too many attempts, try again later' using errcode = 'P0001';
  end if;

  select * into v_code from public.activation_codes where code_hash = public.hash_code(p_code) for update;
  if not found or v_code.status = 'revoked' then
    insert into public.audit_events (user_id, kind) values (v_uid, 'code.failed');
    raise exception 'invalid code' using errcode = 'P0001';
  end if;
  select * into v_batch from public.code_batches where id = v_code.batch_id;
  if v_batch.expires_at is not null and v_batch.expires_at < now() then
    raise exception 'code expired' using errcode = 'P0001';
  end if;
  if v_code.status = 'redeemed' then
    if v_code.redeemed_by = v_uid then
      book_id := v_batch.book_id; already_owned := true; return next; return;
    end if;
    insert into public.audit_events (user_id, kind) values (v_uid, 'code.failed');
    raise exception 'code already used by another account' using errcode = 'P0001';
  end if;

  if exists (select 1 from public.entitlements e where e.user_id = v_uid and e.book_id = v_batch.book_id) then
    -- the user already owns this book through another code: keep this code unused
    book_id := v_batch.book_id; already_owned := true; return next; return;
  end if;

  update public.activation_codes set status = 'redeemed', redeemed_by = v_uid, redeemed_at = now()
  where id = v_code.id;
  insert into public.entitlements (user_id, book_id, code_id) values (v_uid, v_batch.book_id, v_code.id);
  insert into public.audit_events (user_id, kind, details)
  values (v_uid, 'code.redeemed', jsonb_build_object('code_id', v_code.id, 'book_id', v_batch.book_id));
  book_id := v_batch.book_id; already_owned := false;
  return next;
end $$;

-- User: register this install's public key (idempotent on the fingerprint).
create or replace function public.register_device(p_public_key jsonb, p_label text default null, p_platform text default 'web')
returns uuid
language plpgsql security definer set search_path = public, extensions as $$
declare
  v_uid uuid := auth.uid();
  v_fp text := encode(extensions.digest(p_public_key::text, 'sha256'), 'hex');
  v_id uuid;
begin
  if v_uid is null then raise exception 'sign in first' using errcode = '42501'; end if;
  select id into v_id from public.devices where key_fingerprint = v_fp;
  if v_id is not null then
    update public.devices set last_seen_at = now(), revoked_at = null
    where id = v_id and user_id = v_uid;
    if not found then raise exception 'device belongs to another account' using errcode = '42501'; end if;
    return v_id;
  end if;
  insert into public.devices (user_id, public_key, key_fingerprint, label, platform)
  values (v_uid, p_public_key, v_fp, left(p_label, 60), p_platform)
  returning id into v_id;
  return v_id;
end $$;

-- Bind a device to the code that gave the user a book. Enforces the device limit
-- (2 by default). Called by the get-content-key edge function before it hands out a key,
-- and from the app right after a code is redeemed.
create or replace function public.bind_device(p_device_id uuid, p_book_id uuid)
returns table (bound boolean, active_devices int, max_devices int)
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_code_id uuid;
  v_max int;
  v_n int;
begin
  if v_uid is null then raise exception 'sign in first' using errcode = '42501'; end if;
  if not exists (select 1 from public.devices d where d.id = p_device_id and d.user_id = v_uid and d.revoked_at is null) then
    raise exception 'unknown device' using errcode = '42501';
  end if;
  select e.code_id, b.max_devices into v_code_id, v_max
  from public.entitlements e
  join public.activation_codes c on c.id = e.code_id
  join public.code_batches b on b.id = c.batch_id
  where e.user_id = v_uid and e.book_id = p_book_id;
  if v_code_id is null then raise exception 'book not owned' using errcode = '42501'; end if;

  perform 1 from public.activation_codes where id = v_code_id for update;  -- serialize binds per code
  if exists (select 1 from public.code_device_bindings
             where code_id = v_code_id and device_id = p_device_id and released_at is null) then
    select count(*) into v_n from public.code_device_bindings where code_id = v_code_id and released_at is null;
    bound := true; active_devices := v_n; max_devices := v_max; return next; return;
  end if;
  select count(*) into v_n from public.code_device_bindings where code_id = v_code_id and released_at is null;
  if v_n >= v_max then
    bound := false; active_devices := v_n; max_devices := v_max; return next; return;
  end if;
  insert into public.code_device_bindings (code_id, device_id) values (v_code_id, p_device_id);
  insert into public.audit_events (user_id, kind, details)
  values (v_uid, 'device.bound', jsonb_build_object('code_id', v_code_id, 'device_id', p_device_id));
  bound := true; active_devices := v_n + 1; max_devices := v_max;
  return next;
end $$;

-- User: remove a device from "my devices" (frees its slot). Limited to 3 removals per
-- 30 days so a code cannot be passed around by freeing slots over and over.
create or replace function public.release_device(p_device_id uuid)
returns void
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid();
begin
  if v_uid is null then raise exception 'sign in first' using errcode = '42501'; end if;
  if not exists (select 1 from public.devices where id = p_device_id and user_id = v_uid) then
    raise exception 'unknown device' using errcode = '42501';
  end if;
  if not public.is_admin() and (select count(*) from public.audit_events
      where user_id = v_uid and kind = 'device.released' and created_at > now() - interval '30 days') >= 3 then
    raise exception 'device removal limit reached, contact support' using errcode = 'P0001';
  end if;
  update public.code_device_bindings set released_at = now()
  where device_id = p_device_id and released_at is null;
  update public.devices set revoked_at = now() where id = p_device_id;
  insert into public.audit_events (user_id, kind, details)
  values (v_uid, 'device.released', jsonb_build_object('device_id', p_device_id));
end $$;

-- Marker ids that are safe to print (no rotation can be misread as another id).
-- Filled by supabase/seed.sql from source/tools/marker_pool.js (950 ids = about 237 pages).
create table public.marker_pool (marker_id int primary key check (marker_id between 0 and 1023));

-- Admin: give an experience 4 free marker ids from the pool (if it has none yet).
create or replace function public.assign_markers(p_experience_id uuid)
returns table (corner public.marker_corner, marker_id int)
language plpgsql security definer set search_path = public as $$
declare
  v_corner public.marker_corner;
  v_id int;
begin
  if not public.is_admin() then raise exception 'admin only' using errcode = '42501'; end if;
  lock table public.marker_assignments in exclusive mode;
  foreach v_corner in array array['tl', 'tr', 'bl', 'br']::public.marker_corner[] loop
    if not exists (select 1 from public.marker_assignments m where m.experience_id = p_experience_id and m.corner = v_corner) then
      select p.marker_id into v_id from public.marker_pool p
      where not exists (select 1 from public.marker_assignments m where m.marker_id = p.marker_id)
      order by p.marker_id limit 1;
      if v_id is null then raise exception 'no free marker ids left'; end if;
      insert into public.marker_assignments (marker_id, experience_id, corner) values (v_id, p_experience_id, v_corner);
    end if;
  end loop;
  return query select m.corner, m.marker_id from public.marker_assignments m
    where m.experience_id = p_experience_id order by m.corner;
end $$;

-- ============================================================ row level security

alter table public.profiles             enable row level security;
alter table public.books                enable row level security;
alter table public.experiences          enable row level security;
alter table public.marker_assignments   enable row level security;
alter table public.experience_assets    enable row level security;
alter table public.content_keys         enable row level security;
alter table public.code_batches         enable row level security;
alter table public.activation_codes     enable row level security;
alter table public.entitlements         enable row level security;
alter table public.devices              enable row level security;
alter table public.code_device_bindings enable row level security;
alter table public.audit_events         enable row level security;
alter table public.marker_pool          enable row level security;

-- profiles: see and edit yourself; admins see everyone
create policy profiles_self_read   on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy profiles_self_update on public.profiles for update using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

-- catalog: anyone (even signed out, for the landing page) reads published books/pages; admins do everything
create policy books_public_read on public.books for select using (status = 'published' or public.is_admin());
create policy books_admin_write on public.books for all using (public.is_admin()) with check (public.is_admin());

create policy experiences_public_read on public.experiences for select
  using ((status = 'published' and exists (select 1 from public.books b where b.id = book_id and b.status = 'published'))
         or public.is_admin());
create policy experiences_admin_write on public.experiences for all using (public.is_admin()) with check (public.is_admin());

-- the app needs the marker map of published pages to recognize them
create policy markers_public_read on public.marker_assignments for select
  using (public.is_admin() or exists (select 1 from public.experiences e where e.id = experience_id and e.status = 'published'));
create policy markers_admin_write on public.marker_assignments for all using (public.is_admin()) with check (public.is_admin());

create policy assets_admin on public.experience_assets for all using (public.is_admin()) with check (public.is_admin());
create policy pool_admin on public.marker_pool for all using (public.is_admin()) with check (public.is_admin());
-- content_keys: no policy at all = nobody but the service role (edge functions)

create policy batches_admin on public.code_batches for all using (public.is_admin()) with check (public.is_admin());
create policy codes_admin_read on public.activation_codes for select using (public.is_admin() or redeemed_by = auth.uid());
create policy codes_admin_update on public.activation_codes for update using (public.is_admin()) with check (public.is_admin());

create policy entitlements_read on public.entitlements for select using (user_id = auth.uid() or public.is_admin());
create policy entitlements_admin on public.entitlements for delete using (public.is_admin());

create policy devices_read on public.devices for select using (user_id = auth.uid() or public.is_admin());
create policy devices_label on public.devices for update using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy bindings_read on public.code_device_bindings for select
  using (public.is_admin() or exists (select 1 from public.devices d where d.id = device_id and d.user_id = auth.uid()));

create policy audit_admin_read on public.audit_events for select using (public.is_admin());

-- Column-level guard: a user may only rename a device, nothing else.
revoke update on public.devices from authenticated;
grant update (label) on public.devices to authenticated;
revoke update on public.profiles from authenticated;
grant update (full_name, locale) on public.profiles to authenticated;

-- Functions: signed-in users call these; anon cannot.
revoke execute on function public.generate_code_batch(uuid, text, int, int, timestamptz) from public, anon;
revoke execute on function public.redeem_code(text) from public, anon;
revoke execute on function public.register_device(jsonb, text, text) from public, anon;
revoke execute on function public.bind_device(uuid, uuid) from public, anon;
revoke execute on function public.release_device(uuid) from public, anon;
revoke execute on function public.assign_markers(uuid) from public, anon;
grant execute on function public.generate_code_batch(uuid, text, int, int, timestamptz) to authenticated;
grant execute on function public.redeem_code(text) to authenticated;
grant execute on function public.register_device(jsonb, text, text) to authenticated;
grant execute on function public.bind_device(uuid, uuid) to authenticated;
grant execute on function public.release_device(uuid) to authenticated;
grant execute on function public.assign_markers(uuid) to authenticated;

-- Parent dashboard: my books with how many devices are in use. Call: supabase.rpc('my_books')
create or replace function public.my_books()
returns table (book_id uuid, slug text, title jsonb, cover_path text, owned_since timestamptz,
               max_devices int, devices_in_use int)
language sql stable security definer set search_path = public as $$
  select b.id, b.slug, b.title, b.cover_path, e.created_at, bt.max_devices,
         (select count(*)::int from public.code_device_bindings x where x.code_id = e.code_id and x.released_at is null)
  from public.entitlements e
  join public.books b on b.id = e.book_id
  join public.activation_codes c on c.id = e.code_id
  join public.code_batches bt on bt.id = c.batch_id
  where e.user_id = auth.uid()
  order by e.created_at;
$$;
revoke execute on function public.my_books() from public, anon;
grant execute on function public.my_books() to authenticated;

-- ============================================================ storage buckets

insert into storage.buckets (id, name, public) values
  ('public',       'public',       true),   -- covers, landing images, free print PDFs
  ('uploads',      'uploads',      false),  -- admin originals: artwork, .glb, sounds
  ('bundles',      'bundles',      false),  -- encrypted experience bundles
  ('code-exports', 'code-exports', false)   -- CSV files of generated codes
on conflict (id) do nothing;

create policy storage_public_read on storage.objects for select using (bucket_id = 'public');
create policy storage_admin_all on storage.objects for all
  using (bucket_id in ('public', 'uploads', 'bundles', 'code-exports') and public.is_admin())
  with check (bucket_id in ('public', 'uploads', 'bundles', 'code-exports') and public.is_admin());
-- Encrypted bundles: readable by users who own the book. Path = <experience id>/<version>.bin
-- (still useless without the per-device key from the edge function).
create policy storage_bundles_owner on storage.objects for select using (
  bucket_id = 'bundles' and exists (
    select 1 from public.experiences x
    join public.entitlements e on e.book_id = x.book_id and e.user_id = auth.uid()
    where x.id::text = (storage.foldername(name))[1]
  )
);
