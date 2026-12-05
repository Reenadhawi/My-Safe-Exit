// node run.js check|build[,build...]  — runs the plugin code against the mock, each run a fresh plugin instance
const mock = require('./mock6.js'); const fs = require('fs');
const code = fs.readFileSync(__dirname + (process.env.CODE || '/../MSE-Final-Patch-v6.6/code.js'), 'utf8');
(async () => {
  const runs = (process.argv[2] || 'build').split(',');
  const before = mock.snapshot(); console.log('SNAP before', before);
  let k = 0; for (const r of runs) { global.__run = ++k; console.log('=== run', k, r); eval(code); await figma.ui.onmessage({ type: r }); }
  console.log('SNAP after ', mock.snapshot());
  if (process.env.SAVE) fs.writeFileSync(process.env.SAVE, JSON.stringify({}));
})().catch(e => { console.error('CRASH', e); process.exit(1); });
