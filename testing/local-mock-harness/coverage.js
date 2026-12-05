// Coverage: every button / input layer of the 62 frames and their components, EN and AR, is either wired or deliberately inert.
const fs = require('fs'); process.env.QUIET = '1';
const mock = require('./mock6.js'); const code = fs.readFileSync(__dirname + (process.env.CODE || '/../MSE-Final-Patch-v6.6/code.js'), 'utf8');
(async () => {
  global.__run = 1; eval(code); await figma.ui.onmessage({ type: 'build' });
  const rows = [], untagged = [];
  const secs = mock.page.children.filter(s => /^(Batch \d|Components · (Screen States|Parts) · Batch \d)/.test(s.name));
  for (const sec of secs) for (const top of sec.children) {
    const host = top.type === 'COMPONENT_SET' ? top.children : [top];
    for (const v of host) for (const n of [...(v._hotName ? [v] : []), ...v.findAll(k => /^(↪ |Input · )/.test(k.name) || k.name === 'Fire Notification')]) {
      const tag = n._spd.b6r; const where = (top.type === 'COMPONENT_SET' ? top.name + ' · ' + v.name : top.name);
      if (!tag) { untagged.push(where + ' · ' + n.name); continue; }
      const sum = n._rx.map(r => r.trigger.type.replace('ON_', '').toLowerCase() + ':' + describe(r.actions)).join(' ; ');
      rows.push([where, n === v ? n._hotName + ' (whole part)' : n.name, sum || 'inert (by design)']);
    }
  }
  const frames = []; for (const sec of secs) for (const f of sec.children) if (f.type === 'FRAME') frames.push([f.name, f._rx.map(r => r.trigger.type === 'ON_KEY_DOWN' ? String.fromCharCode(r.trigger.keyCodes[0]) : r.trigger.type === 'AFTER_TIMEOUT' ? 'after ' + r.trigger.timeout + 's' : r.trigger.type).join(' ')]);
  function describe(acts) { const d = []; const w = a => a.forEach(x => { if (x.type === 'NODE') { const t = mock.ALLN.get(x.destinationId); d.push(x.navigation.toLowerCase() + '→' + (t.type === 'COMPONENT' ? t.name : t.name.replace(/^(EN|AR) \/ /, ''))); }
      else if (x.type === 'SET_VARIABLE') d.push('set ' + mock.VARS_BY_ID[x.variableId].name); else if (x.type === 'CONDITIONAL') w(x.conditionalBlocks.flatMap(b => b.actions)); else d.push(x.type.toLowerCase()); }); w(acts);
    const uniq = [...new Set(d)]; const nav = uniq.filter(x => /→|back|close/.test(x)), sets = uniq.filter(x => x.startsWith('set ')).map(x => x.slice(4));
    return (nav.length ? nav.join(' | ') : 'stays') + (sets.length ? ' [sets ' + (sets.length > 8 ? sets.slice(0, 8).join(', ') + ' +' + (sets.length - 8) : sets.join(', ')) + ']' : ''); }
  const wired = rows.filter(r => !r[2].startsWith('inert')).length;
  console.log('layers: ' + (rows.length + untagged.length) + ' · wired ' + wired + ' · inert by design ' + (rows.length - wired) + ' · not covered ' + untagged.length);
  if (untagged.length) console.log(untagged.slice(0, 40).join('\n'));
  fs.writeFileSync(__dirname + '/../coverage.json', JSON.stringify({ rows, frames, untagged }));
})();
