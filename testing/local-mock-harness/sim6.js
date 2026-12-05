// Present-mode simulator: executes the reactions stored by the plugin on the mock page.
// Models Figma prototype rules used by Batch 6: variant selection from bound variables, overlays, Back, Close, Swap,
// Change to (interactive components), conditionals, set variable (literal and variable), key and after-delay triggers.
const fs = require('fs'), path = require('path');
const ARMAP = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'armap.json'), 'utf8'));
const EN2AR = {}; for (const ps of Object.values(ARMAP)) for (const [en, , ar] of ps) (EN2AR[en] = EN2AR[en] || new Set()).add(ar);
const parseV = n => Object.fromEntries(n.split(', ').map(p => p.split('=')));
class Sim {
  constructor(mock, opts = {}) { this.m = mock; this.stopAfterNav = !!opts.stopAfterNav; this.vars = {}; for (const v of Object.values(mock.VARS)) this.vars[v.name] = v.valuesByMode.m; this.overlays = []; this.hist = []; this.ov = {}; this.last = {}; this.trace = []; this.base = null; }
  v(n) { if (!(n in this.vars)) throw new Error('sim: unknown variable ' + n); return this.vars[n]; }
  frameByName(name) { for (const s of this.m.page.children) for (const f of s.children) if (f.type === 'FRAME' && f.name === name) return f; throw new Error('sim: frame ' + name); }
  lang() { return this.top().name.startsWith('AR /') ? 'AR' : 'EN'; }
  top() { return this.overlays.length ? this.overlays[this.overlays.length - 1] : this.base; }
  where() { return this.top().name + (this.overlays.length ? ' (over ' + this.base.name + ')' : ''); }
  // variant shown by an instance
  variantOf(inst) {
    if (this.ov[inst.id]) return this.ov[inst.id];
    const set = inst._main ? inst._main.parent : this.m.SETS[inst._set]; if (!set) return null;
    const want = Object.assign({}, inst._main ? parseV(inst._main.name) : parseV(set.children[0].name), inst._props);
    for (const [p, v] of Object.entries(inst._bind || {})) { const val = this.vars[v]; if (val === undefined) { want[p] = v; continue; } want[p] = String(val); }
    const hit = set.children.find(c => { const pv = parseV(c.name); return Object.keys(pv).every(k => pv[k] === want[k]); });
    if (hit) { this.last[inst.id] = hit; return hit; }
    return this.last[inst.id] || set.children[0];   // Figma keeps the last valid variant when a value is not an option
  }
  // visible nodes of the shown screen, with the instance that shows each one
  visible(root) {
    const out = [];
    const walk = (n, inst) => { for (const k of n.children) {
      if (k.visible === false) continue; if (k._vis && this.vars[k._vis] === false) continue;
      if (k.type === 'INSTANCE') { const vnt = this.variantOf(k); if (vnt) { out.push({ node: vnt, inst: k }); walk(vnt, k); } continue; }
      out.push({ node: k, inst }); walk(k, inst); } };
    walk(root, null); return out;
  }
  find(enName, rank = 0) {
    const names = this.lang() === 'AR' ? new Set([enName, ...(EN2AR[enName] || [])]) : new Set([enName]);
    const vis = this.visible(this.top()).filter(x => names.has(x.node.name) || (x.node._hotName && names.has(x.node._hotName)));
    vis.sort((a, b) => (a.node.absoluteBoundingBox.y - b.node.absoluteBoundingBox.y) || (a.node.absoluteBoundingBox.x - b.node.absoluteBoundingBox.x));
    return vis[rank];
  }
  click(enName, rank = 0) {
    const hit = this.find(enName, rank); if (!hit) throw new Error('sim: "' + enName + '" not visible on ' + this.where());
    const rx = hit.node.reactions.filter(r => r.trigger.type === 'ON_CLICK');
    if (!rx.length) throw new Error('sim: "' + enName + '" on ' + this.where() + ' has no click interaction');
    this.trace.push('click ' + enName + ' @ ' + this.where());
    for (const r of rx) this.exec(r.actions, hit);
    return this;
  }
  hasClick(enName, rank = 0) { const hit = this.find(enName, rank); return !!(hit && hit.node.reactions.some(r => r.trigger.type === 'ON_CLICK')); }
  key(k) {
    const code = { F: 70, H: 72, N: 78, X: 88, E: 69, D: 68 }[k];
    for (const fr of [this.top(), this.base]) { const rx = fr.reactions.filter(r => r.trigger.type === 'ON_KEY_DOWN' && r.trigger.keyCodes.includes(code)); if (rx.length) { this.trace.push('key ' + k + ' @ ' + this.where()); for (const r of rx) this.exec(r.actions, null); return this; } }
    this.trace.push('key ' + k + ' (no interaction) @ ' + this.where()); return this;
  }
  wait(sec) {   // fires the after-delay interactions of the shown screen and of the shown toast states (loops are checked separately)
    const fr = this.top(); const t = fr.reactions.find(r => r.trigger.type === 'AFTER_TIMEOUT' && r.trigger.timeout <= sec && r.trigger.timeout >= 0.5);
    if (t && !this._fired) { this._fired = true; this.exec(t.actions, null); return this; }
    for (const x of this.visible(this.top())) if (x.node.type === 'COMPONENT') { const r = x.node.reactions.find(r => r.trigger.type === 'AFTER_TIMEOUT' && r.trigger.timeout >= 0.5 && r.trigger.timeout <= sec); if (r) { this.exec(r.actions, x); return this; } }
    return this;
  }
  val(d) { if (d.type === 'VARIABLE_ALIAS') return this.vars[this.m.VARS_BY_ID[d.value.id].name]; if (d.type === 'EXPRESSION') return this.expr(d.value); return d.value; }
  expr(e) { const [a, b] = e.expressionArguments.map(x => this.val(x));
    switch (e.expressionFunction) { case 'EQUALS': return a === b; case 'NOT_EQUAL': return a !== b; case 'AND': return a && b; case 'OR': return a || b; } throw new Error('expr'); }
  exec(acts, src) {
    for (const a of acts) {
      if (a.type === 'SET_VARIABLE') { const v = this.m.VARS_BY_ID[a.variableId]; this.vars[v.name] = this.val(a.variableValue); }
      else if (a.type === 'CONDITIONAL') { const b = a.conditionalBlocks.find(b => !b.condition || this.val(b.condition)); if (b) { const stop = this.exec(b.actions, src); if (stop && this.stopAfterNav) return true; } }
      else if (a.type === 'NODE') {
        const d = this.m.ALLN.get(a.destinationId);
        if (a.navigation === 'NAVIGATE') { if (this.base) this.hist.push(this.base); this.base = d; this.overlays = []; this.ov = {}; this._fired = false; if (this.stopAfterNav) return true; }
        else if (a.navigation === 'OVERLAY') { this.overlays.push(d); this._fired = false; }
        else if (a.navigation === 'SWAP') { if (this.overlays.length) this.overlays[this.overlays.length - 1] = d; else this.overlays.push(d); this._fired = false; }
        else if (a.navigation === 'CHANGE_TO') { if (!src || !src.inst) throw new Error('sim: change-to without an instance'); this.ov[src.inst.id] = d; }
      } else if (a.type === 'BACK') { if (this.overlays.length) this.overlays.pop(); else if (this.hist.length) this.base = this.hist.pop(); }
      else if (a.type === 'CLOSE') { if (!this.overlays.length) throw new Error('sim: close with no overlay on ' + this.where()); this.overlays.pop(); this.ov = {}; }
    }
    return false;
  }
  start(launcherName, L) { const f = this.frameByName(launcherName); this.base = f; this.overlays = []; this.hist = []; return this.click('↪ Start · ' + L); }
  go(frameName) { this.base = this.frameByName(frameName); this.overlays = []; return this; }   // test harness only
  shows(variantSet) { return this.visible(this.top()).filter(x => x.node.type === 'COMPONENT' && x.node.parent.name === variantSet).map(x => x.node.name); }
}
module.exports = Sim;
