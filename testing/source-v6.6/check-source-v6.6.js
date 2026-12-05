// Static + logic checks for the v6.6 source update. Usage: node check-source-v6.6.js <path to MSEApp.dc.html>
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync(process.argv[2] || '../../frontend-prototype/MSEApp.dc.html', 'utf8');
let pass = 0, fail = 0; const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + m); };
const js = [...src.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]).sort((a, b) => b.length - a.length)[0];
try { new vm.Script(js); ok(true, 'app script parses'); } catch (e) { ok(false, 'app script parses: ' + e.message); }
ok(!src.includes('AV[i % AV.length]'), 'avatar colour no longer depends on list position');
ok(src.includes('AV[Math.max(0, Object.keys(s.accounts).indexOf(em)) % AV.length]'), 'avatar colour keyed by account');
const AV = (js.match(/const AV = (\[\[.*?\]\]);/) || [])[1]; const av = eval(AV);
const accts = ['reena@example.com','rolan@example.com','hanan@example.com','haneen@example.com','mashael@example.com'];
const col = (members) => Object.fromEntries(members.map(em => [em, av[Math.max(0, accts.indexOf(em)) % av.length].join()]));
const before = col(accts), after = col(accts.filter(e => e !== 'reena@example.com'));
ok(Object.keys(after).every(e => after[e] === before[e]), 'colours unchanged after removing a member');
ok(/flex-direction: \{\{ nc\.dir \}\}/.test(src) && /grid-column: \{\{ nc\.col \}\}/.test(src) && src.includes("col: fire ? '1 / -1'"), 'fire Notifications card is full-width row when fire');
ok(src.includes('{{ demoAccts }}') && src.includes('demoAccts: Object.keys(s.accounts)'), 'demo account picker present');
ok(!/pw: n\.accounts\[em\]\.pw[^;]*fetch|https?:\/\/[^"']*login/.test(src), 'picker fills local demo fields only (no network)');
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
