// Batch 6 prep: EN↔AR hotspot mapping from the approved builders' data (geometry, mirrored for RTL).
const fs = require('fs'); const M = require('./model.json');
function hots(tree, out = []) { for (const n of tree) { if (n.t === 'B') out.push({ n: n.n, x: n.x + n.w / 2, y: n.y + n.h / 2, tx: n.x, ty: n.y }); if (n.c) hots(n.c, out); } return out; }
function ranked(list) { const by = {}; for (const h of list) (by[h.n] = by[h.n] || []).push(h); for (const a of Object.values(by)) { a.sort((p, q) => p.ty - q.ty || p.tx - q.tx); a.forEach((h, i) => h.r = i); } return list; }
function root(tree) { const r = tree[0]; return r.t === 'I' ? null : r; }
const map = {}; const issues = []; let pairs = 0, worst = 0;
function pair(key, enTree, arTree) {
  const E = ranked(hots(enTree)), A = ranked(hots(arTree)); const re = root(enTree), ra = root(arTree);
  const cxE = re ? re.x + re.w / 2 : 195, cxA = ra ? ra.x + ra.w / 2 : 195;
  if (E.length !== A.length) issues.push(key + ': EN ' + E.length + ' / AR ' + A.length + ' hotspots');
  const used = new Set(), res = [];
  for (const e of E) {
    let best = null, bd = 1e9;
    for (const a of A) { if (used.has(a)) continue; if (e.n.startsWith('Input · ') !== a.n.startsWith('Input · ')) continue; if (e.n.startsWith('Input · ') && e.n !== a.n) continue;
      const d = Math.hypot((cxE - e.x) - (a.x - cxA), e.y - a.y); if (d < bd) { bd = d; best = a; } }
    if (!best) { issues.push(key + ': no AR match for ' + e.n); continue; }
    used.add(best); worst = Math.max(worst, bd); if (bd > 24) issues.push(key + ': ' + e.n + ' ↔ ' + best.n + ' distance ' + bd.toFixed(1));
    res.push([e.n, e.r, best.n, best.r]); pairs++;
  }
  map[key] = res;
}
for (const [set, vs] of Object.entries(M.sets)) { if (!set.includes(' / EN / ')) continue; const ar = M.sets[set.replace(' / EN / ', ' / AR / ')];
  if (!ar) { issues.push('no AR set for ' + set); continue; }
  for (const v of Object.keys(vs)) { if (!ar[v]) { issues.push('no AR variant ' + set + ' ' + v); continue; } pair(set + '|' + v, vs[v], ar[v]); } }
for (const [f, v] of Object.entries(M.frames)) if (v.plain && f.startsWith('EN /')) pair('frame|' + f.slice(5), v.plain, M.frames['AR /' + f.slice(4)].plain);
fs.writeFileSync('armap.json', JSON.stringify(map));
const hot = {}; for (const [set, vs] of Object.entries(M.sets)) if (set.includes(' / EN / ')) for (const [v, t] of Object.entries(vs)) hot[set + '|' + v] = ranked(hots(t)).map(h => [h.n, h.r]);
for (const [set, vs] of Object.entries(M.sets)) if (!set.includes(' / EN / ') && !set.includes(' / AR / ')) for (const [v, t] of Object.entries(vs)) hot[set + '|' + v] = ranked(hots(t)).map(h => [h.n, h.r]);
const inputs = {}; for (const s of ['Create Account', 'Log In', 'Create Home', 'Join Existing Home']) inputs[s] = [...new Set(Object.values(M.sets['MSE / Screen / EN / ' + s]).flatMap(t => hots(t).map(h => h.n)).filter(n => n.startsWith('Input · ')))];
const rootHot = {}; for (const [set, vs] of Object.entries(M.sets)) if (set.includes(' / EN / ')) for (const [v, t] of Object.entries(vs)) if (t[0] && t[0].t === 'B') rootHot[set + "|" + v] = t[0].n;
fs.writeFileSync('b6data.json', JSON.stringify({ armap: map, hot, inputs, root: rootHot }));
console.log('root buttons', Object.keys(rootHot).length);
console.log('inputs', JSON.stringify(inputs));
console.log('pairs', pairs, 'worst distance', worst.toFixed(1)); console.log(issues.join('\n') || 'no issues');
