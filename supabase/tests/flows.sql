-- End-to-end checks of the main flows. Every check raises on failure.
\set ON_ERROR_STOP 1
insert into auth.users (id, email, raw_user_meta_data) values
  ('aaaaaaaa-0000-4000-8000-000000000001', 'admin@test', '{"full_name":"Admin"}'),
  ('bbbbbbbb-0000-4000-8000-000000000002', 'parent@test', '{"locale":"ar"}'),
  ('cccccccc-0000-4000-8000-000000000003', 'other@test', '{}');
update public.profiles set role = 'admin' where id = 'aaaaaaaa-0000-4000-8000-000000000001';
do $$ begin assert (select locale from public.profiles where id = 'bbbbbbbb-0000-4000-8000-000000000002') = 'ar'; end $$;

create temp table t_codes (batch_id uuid, code text);
grant all on t_codes to authenticated;

-- signed out: sees published catalog, cannot redeem
set role anon;
do $$ begin
  assert (select count(*) from public.experiences) = 10, 'anon sees 10 published pages';
  assert (select count(*) from public.marker_assignments) = 40, 'anon sees marker map';
  assert (select count(*) from public.activation_codes) = 0;
end $$;
reset role;

-- admin generates 5 codes
set role authenticated; select set_config('request.jwt.claim.sub', 'aaaaaaaa-0000-4000-8000-000000000001', false);
insert into t_codes select * from public.generate_code_batch('00000000-0000-4000-8000-000000000001', 'Test batch', 5);
do $$ begin
  assert (select count(*) from t_codes) = 5;
  assert (select bool_and(code ~ '^LW-[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}$') from t_codes), 'code format';
end $$;
-- admin assigns markers to a new draft page: 4 ids from the pool, none already used
insert into public.experiences (id, book_id, slug, title) values ('dddddddd-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000001', 'new-page', '{"fr":"Nouvelle"}');
do $$ begin
  assert (select count(*) from public.assign_markers('dddddddd-0000-4000-8000-000000000001')) = 4;
  assert (select count(*) from public.assign_markers('dddddddd-0000-4000-8000-000000000001')) = 4, 'idempotent';
  assert (select count(distinct marker_id) from public.marker_assignments) = 44;
end $$;

-- parent: cannot generate codes, redeems one (with messy formatting), registers 3 devices
select set_config('request.jwt.claim.sub', 'bbbbbbbb-0000-4000-8000-000000000002', false);
do $$ begin
  begin perform public.generate_code_batch('00000000-0000-4000-8000-000000000001', 'x', 1); assert false, 'non-admin generated codes';
  exception when insufficient_privilege then null; end;
  begin perform public.redeem_code('LW-0000-0000-0000'); assert false, 'bad code accepted';
  exception when raise_exception then null; end;
  begin update public.profiles set role = 'admin' where id = auth.uid(); assert false, 'self-promotion';
  exception when insufficient_privilege then null; end;
end $$;
select * from public.redeem_code(lower(replace((select code from t_codes limit 1), '-', ' ')));
do $$
declare d1 uuid; d2 uuid; d3 uuid; r record;
begin
  assert (select count(*) from public.my_books()) = 1, 'book owned';
  assert (select already_owned from public.redeem_code((select code from t_codes limit 1))), 'same user re-redeem ok';
  d1 := public.register_device('{"kty":"EC","x":"1"}', 'Phone A', 'android');
  d2 := public.register_device('{"kty":"EC","x":"2"}', 'Phone B', 'android');
  d3 := public.register_device('{"kty":"EC","x":"3"}', 'Tablet', 'web');
  assert public.register_device('{"kty":"EC","x":"1"}') = d1, 'register idempotent';
  select * into r from public.bind_device(d1, '00000000-0000-4000-8000-000000000001'); assert r.bound and r.active_devices = 1;
  select * into r from public.bind_device(d2, '00000000-0000-4000-8000-000000000001'); assert r.bound and r.active_devices = 2;
  select * into r from public.bind_device(d1, '00000000-0000-4000-8000-000000000001'); assert r.bound and r.active_devices = 2, 'rebind same device';
  select * into r from public.bind_device(d3, '00000000-0000-4000-8000-000000000001'); assert not r.bound and r.active_devices = 2, '3rd device refused';
  perform public.release_device(d2);
  select * into r from public.bind_device(d3, '00000000-0000-4000-8000-000000000001'); assert r.bound, '3rd device ok after removing one';
  assert (select devices_in_use from public.my_books()) = 2;
  assert (select count(*) from public.content_keys) = 0;
end $$;

-- another user: code already used, cannot see parent's devices, cannot use parent's device
select set_config('request.jwt.claim.sub', 'cccccccc-0000-4000-8000-000000000003', false);
do $$ begin
  begin perform public.redeem_code((select code from t_codes limit 1)); assert false, 'code reused by other account';
  exception when raise_exception then null; end;
  assert (select count(*) from public.devices) = 0, 'devices are private';
  assert (select count(*) from public.my_books()) = 0;
  begin perform public.register_device('{"kty":"EC","x":"1"}'); assert false, 'stole a device';
  exception when insufficient_privilege then null; end;
end $$;
reset role;
\echo ALL FLOW CHECKS PASSED
