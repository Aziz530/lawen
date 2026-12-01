// Writes supabase/seed.sql: the marker pool, book 1 and its 10 built-in example pages.
//   node source/tools/make_seed.js
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const L = require('../src/pages.js');
const q = s => "'" + String(s).replace(/'/g, "''") + "'";
const j = o => q(JSON.stringify(o)) + '::jsonb';
const BOOK = '00000000-0000-4000-8000-000000000001';
const expId = i => `00000000-0000-4000-8000-1000000000${String(i + 1).padStart(2, '0')}`;
let out = `-- Lawwen seed data. Run after the migration (SQL Editor > New query > paste > Run).\n-- Safe to run twice.\n\n`;
out += execFileSync('node', [path.join(__dirname, 'marker_pool.js'), '--sql']).toString() + '\n';
out += `insert into public.books (id, slug, title, description, status, sort_order) values (${q(BOOK)}, 'cahier-1', ${j({ en: 'My magic coloring book', fr: 'Mon cahier de coloriage magique', ar: 'كرّاس التلوين السحري' })}, ${j({ en: '10 pages from Tunisia that come to life.', fr: '10 pages de Tunisie qui prennent vie.', ar: '10 صفحات من تونس تتحرّك.' })}, 'published', 1)\non conflict (id) do nothing;\n\n`;
L.PAGES.forEach((p, i) => {
  const settings = { mode: p.mode, motion: p.motion || null, scale: p.scale || null };
  out += `insert into public.experiences (id, book_id, slug, title, tagline, status, sort_order, engine, builtin_key, settings, version, published_at, print_pdf_path) values (${q(expId(i))}, ${q(BOOK)}, ${q(p.key)}, ${j({ fr: p.title.fr, ar: p.title.ar })}, ${j(p.tagline || {})}, 'published', ${i + 1}, 'builtin', ${q(p.key)}, ${j(settings)}, 1, now(), ${q('print/lawwen-' + p.key + '.pdf')})\non conflict (id) do nothing;\n`;
  out += `insert into public.marker_assignments (marker_id, experience_id, corner) values ${Object.entries(p.ids).map(([c, id]) => `(${id}, ${q(expId(i))}, '${c}')`).join(', ')}\non conflict do nothing;\n\n`;
});
out += `-- Make yourself admin (replace the email, run once after you sign up):\n-- update public.profiles set role = 'admin' where id = (select id from auth.users where email = 'you@example.com');\n`;
fs.writeFileSync(path.join(__dirname, '../../supabase/seed.sql'), out);
console.log('wrote supabase/seed.sql', out.length);
