// Robustness tests: reruns, partial failures, foreign interactions, hand edits, wrong file, alias fallback.
const fs = require('fs'); process.env.QUIET = '1';
const mode = process.argv[2];
const mock = require('./mock6.js');
const code = fs.readFileSync(__dirname + (process.env.CODE || '/../MSE-Final-Patch-v6.6/code.js'), 'utf8');
const last = re => mock.LOG.filter(l => re.test(l)).slice(-1)[0] || '(none)';
const rxCount = () => { let n = 0, nodes = 0; for (const x of mock.ALLN.values()) if (!x.removed && x._rx.length) { n += x._rx.length; nodes++; } return n + ' reactions on ' + nodes + ' layers'; };
(async () => {
  const snap0 = mock.snapshot();
  const run = async (type) => { global.__run = (global.__run || 0) + 1; mock.LOG.length = 0; eval(code); await figma.ui.onmessage({ type }); return mock.DONE[mock.DONE.length - 1]; };
  const out = [];
  if (mode === 'foreign') {   // an interaction that is not Batch 6's must be kept, before and after reruns
    const set = [...mock.page.children].flatMap(s => s.children).find(c => c.name === 'MSE / Part / EN / Tab Bar');
    const home = set.children[0].findOne(n => n.name === '↪ Home');
    await home.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'BACK' }] }]);
    const ok1 = await run('build'); const ok2 = await run('build');
    out.push('build ' + ok1 + ' · rebuild ' + ok2 + ' · Home tab reactions: ' + home.reactions.length + ' (first kept: ' + (home.reactions[0].actions[0].type === 'BACK') + ')');
    out.push(last(/other \(non-Batch 6\)/));
  } else if (mode === 'handedit') {   // a Batch 6 interaction edited by hand is reported and left alone
    await run('build'); const set = [...mock.page.children].flatMap(s => s.children).find(c => c.name === 'MSE / Part / EN / Location Card');
    const b = set.children[0].findOne(n => n.name === '↪ Change Location'); const rx = b.reactions; rx[0].actions[rx[0].actions.length - 1].transition.duration = 0.8; await b.setReactionsAsync(rx);
    const ok = await run('build'); out.push('rebuild ok=' + ok + ' · ' + last(/edited by hand/)); out.push('duration still 0.8: ' + (b.reactions[0].actions.slice(-1)[0].transition.duration === 0.8));
  } else if (mode === 'wrongfile') { const ok = await run('build'); out.push('ok=' + ok + ' · ' + mock.LOG[1] + ' · nodes with reactions: ' + rxCount());
  } else {
    const types = (process.argv[3] || 'build,build').split(',');
    for (const t of types) { const ok = await run(t); out.push(t + ' → ' + ok + ' · ' + last(/^Interactions:|Planned reactions/) + ' · errors: ' + mock.LOG.filter(l => /^ERROR/.test(l)).length + (mock.LOG.filter(l => /^ERROR/.test(l))[0] ? ' (first: ' + mock.LOG.filter(l => /^ERROR/.test(l))[0].slice(0, 110) + ')' : ''));
      if (mock.LOG.some(l => /^Note:/.test(l))) out.push('   ' + last(/^Note:/)); }
  }
  // duplicates
  const sec = mock.page.children.filter(s => s.name === 'Presentation · Flow Launchers'); const ln = sec.flatMap(s => s.children).length;
  const scan = [...mock.ALLN.values()].filter(n => !n.removed && n.type === 'COMPONENT_SET' && n.name === 'MSE / Part / Scan Line').length;
  const scanInst = [...mock.ALLN.values()].filter(n => !n.removed && n.name === 'Scan line (animated)' && n.parent && !n.parent.removed).length;
  const vars = Object.keys(mock.VARS).length;
  const keys = []; for (const n of mock.ALLN.values()) if (!n.removed) { const k = n._rx.filter(r => r.trigger.type === 'ON_KEY_DOWN').map(r => r.trigger.keyCodes[0]); if (new Set(k).size !== k.length) keys.push(n.name); }
  out.push('launcher sections ' + sec.length + ' · launcher frames ' + ln + ' · scan-line sets ' + scan + ' · scan-line instances ' + scanInst + ' · variables ' + vars + ' · nodes with duplicate keys ' + keys.length + ' · flows ' + mock.page.flowStartingPoints.length);
  out.push('earlier batches identical: ' + (mock.snapshot() === snap0) + ' · ' + rxCount());
  let maxA = 0; const cnt = a => a.reduce((t, x) => t + 1 + (x.conditionalBlocks ? x.conditionalBlocks.reduce((u, b) => u + cnt(b.actions), 0) : 0), 0);
  for (const n of mock.ALLN.values()) for (const r of n._rx) maxA = Math.max(maxA, cnt(r.actions));
  out.push('largest reaction: ' + maxA + ' actions (including conditional blocks)');
  console.log(out.join('\n'));
})().catch(e => { console.error('CRASH', e); process.exit(1); });
