const fs = require('fs'); process.env.QUIET = '1';
const mock = require('./mock6.js'); const code = fs.readFileSync(__dirname + (process.env.CODE || '/../MSE-Final-Patch-v6.6/code.js'), 'utf8');
(async () => { global.__run = 1; eval(code); await figma.ui.onmessage({ type: 'build' });
  const dom = {}; const add = (n, v) => (dom[n] = dom[n] || new Set()).add(JSON.stringify(v));
  const w = acts => acts.forEach(a => { if (a.type === 'SET_VARIABLE') add(mock.VARS_BY_ID[a.variableId].name, a.variableValue.type === 'VARIABLE_ALIAS' ? '←' + mock.VARS_BY_ID[a.variableValue.value.id].name : a.variableValue.value);
    if (a.type === 'CONDITIONAL') a.conditionalBlocks.forEach(b => { if (b.condition) cw(b.condition); w(b.actions); }); });
  const cw = c => { const e = c.value; if (e.expressionFunction === 'AND' || e.expressionFunction === 'OR') return e.expressionArguments.forEach(cw); const [x, y] = e.expressionArguments; add(mock.VARS_BY_ID[x.value.id].name, '?' + JSON.stringify(y.value)); };
  for (const n of mock.ALLN.values()) for (const r of n._rx) w(r.actions);
  // options of variant properties bound to each variable
  const opt = {}; for (const s of Object.values(mock.SETS)) { const props = {}; s.children.forEach(c => c.name.split(', ').forEach(p => { const [k, v] = p.split('='); (props[k] = props[k] || new Set()).add(v); })); }
  const bindOpts = {}; for (const n of mock.ALLN.values()) if (n.type === 'INSTANCE' && n._bind) for (const [p, v] of Object.entries(n._bind)) { const set = mock.SETS[n._set]; if (!set) continue; const o = new Set(set.children.map(c => Object.fromEntries(c.name.split(', ').map(x => x.split('=')))[p]).filter(Boolean)); (bindOpts[v] = bindOpts[v] || new Set()); o.forEach(x => bindOpts[v].add(x)); }
  for (const [k, s] of Object.entries(dom).sort()) { const lits = [...s].filter(x => !x.startsWith('"←') && !x.startsWith('"?')).map(x => JSON.parse(x)); const bad = bindOpts[k] ? lits.filter(x => typeof x === 'string' && !bindOpts[k].has(x)) : [];
    console.log(k.padEnd(16), [...s].map(x => JSON.parse(x)).join(' | ').slice(0, 230), bad.length ? '   ⚠ not a variant option: ' + bad.join(',') : ''); }
})();
