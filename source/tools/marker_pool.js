// Marker id safety. js-aruco reads a 5x5 grid in 4 rotations and accepts the first rotation
// that is an exact codeword. An id is "safe" when none of its 3 other rotations is within
// 2 bits of any codeword, so a page can never be read as rotated or as another page.
// The pool = ids that are also >= 3 bits away (all rotations) from every other pool id.
//   node source/tools/marker_pool.js           -> checks the 10 pages, prints pool size
//   node source/tools/marker_pool.js --sql     -> SQL insert for public.marker_pool
const L = require('../src/pages.js');
const WORDS = [[1,0,0,0,0],[1,0,1,1,1],[0,1,0,0,1],[0,1,1,1,0]];
const bits = id => L.markerBits(id);
const rot = m => m.map((row, i) => row.map((_, j) => m[m.length - j - 1][i]));
const rots = m => { const r = [m]; for (let i = 1; i < 4; i++) r.push(rot(r[i - 1])); return r; };
const codewordDist = m => m.reduce((a, row) => a + Math.min(...WORDS.map(w => w.reduce((s, b, k) => s + (b !== row[k]), 0))), 0);
const dist = (a, b) => a.reduce((s, row, i) => s + row.reduce((t, v, j) => t + (v !== b[i][j]), 0), 0);
const isSafe = id => rots(bits(id)).slice(1).every(r => codewordDist(r) >= 2);
const far = (a, b) => rots(bits(a)).every(r => dist(r, bits(b)) >= 3);

const used = [];
let ok = true;
L.PAGES.forEach(p => Object.entries(p.ids).forEach(([c, id]) => {
  if (!isSafe(id)) { ok = false; console.error(`UNSAFE ${p.key}.${c} = ${id}`); }
  if (used.includes(id)) { ok = false; console.error(`DUPLICATE ${p.key}.${c} = ${id}`); }
  used.push(id);
}));
for (const a of used) for (const b of used) if (a !== b && !far(a, b)) { ok = false; console.error(`TOO CLOSE ${a} ~ ${b}`); }

const pool = [...used];
for (let id = 0; id < 1024; id++) if (!pool.includes(id) && isSafe(id) && pool.every(p => far(id, p) && far(p, id))) pool.push(id);
const free = pool.length - used.length;
if (process.argv.includes('--sql')) {
  console.log('insert into public.marker_pool (marker_id) values\n  ' + pool.sort((a, b) => a - b).map(i => `(${i})`).join(', ') + '\non conflict do nothing;');
} else {
  console.log(`pages: ${L.PAGES.length}, marker ids in use: ${used.length}, all safe and distinct: ${ok}`);
  console.log(`pool: ${pool.length} ids -> room for ${Math.floor(free / 4)} more pages`);
}
process.exit(ok ? 0 : 1);
