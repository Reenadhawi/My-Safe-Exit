# Batch 5 data preparation (Option A): 29 Settings · 30 Language · 31 Log Out (EN + AR = 6 main frames)
import json, copy, sys
exec(open('/home/claude/b2/prep_b2.py').read().split("# ---------- language")[0])
B5 = '/home/claude/x/b5'
def B(L, j): return S(L, j, base=B5)
items = []
def part(L, setn, vname, spec, **kw): items.append({'kind': 'variant', 'group': 'part', 'L': L, 'set': f'MSE / Part / {L} / {setn}', 'name': vname, 'spec': spec, **kw})
def state(L, setn, vname, spec): items.append({'kind': 'variant', 'group': 'state', 'L': L, 'set': f'MSE / Screen / {L} / {setn}', 'name': vname, 'spec': spec})
def modal(spec):
    m = find(spec, lambda n: n['w'] == 390 and n['h'] == 844 and (n.get('s') or {}).get('abs') and 'rgba(8, 24, 16' in str((n.get('s') or {}).get('bg')))
    assert m, 'modal not found'; w = copy.deepcopy(m[0]); w['s'] = dict(w['s']); w['s'].pop('abs', None); return w
navOf = lambda s: find(s, lambda n: n.get('tag') == 'nav')
for L in ['EN', 'AR']:
    for r in ('owner', 'member', 'guest'):
        s = B(L, f'set_{r}'); nv = navOf(s)
        part(L, 'Tab Bar', f'role={r}, tab=settings', copy.deepcopy(nv[0]), existingSet=1)
        replace(s, nv[1], inst(nv[0], f'MSE / Part / {L} / Tab Bar', {'role': r, 'tab': 'settings'}))
        state(L, 'Settings', f'role={r}', s)
    state(L, 'Language', 'state=default', modal(B(L, 'set_lang')))
    state(L, 'Log Out', 'state=confirm', modal(B(L, 'set_logout')))
    t = find(B(L, 'end_primary'), lambda n: T(n) in ('Guest visit ended', 'انتهت الزيارة'))
    node = copy.deepcopy(at(B(L, 'end_primary'), t[1][:-1])); assert node['w'] > 300 and node['h'] < 100
    part(L, 'Visit Ended Toast', 'state=default', {'x': 0, 'y': 0, 'w': 390, 'h': 844, 's': {'d': 'block'}, 'c': [node], 'nm': 'Toast'})
SCREENS = [('29', 'Settings', {'role': 'role'}, 'plain'), ('30', 'Language', {}, 'overlay'), ('31', 'Log Out', {}, 'overlay')]
screens = [{'kind': 'screen', 'L': L, 'num': n, 'title': t, 'set': f'MSE / Screen / {L} / {t}', 'bind': b, 'mode': m} for L in ['EN', 'AR'] for (n, t, b, m) in SCREENS]
out = {'parts': [i for i in items if i['group'] == 'part'], 'states': [i for i in items if i['group'] == 'state'], 'screens': screens, 'vars': {'lang': 'en'}}
json.dump(out, open('/home/claude/b5/b5data.json', 'w'), ensure_ascii=False, separators=(',', ':'))
from collections import Counter
print({k: len(v) for k, v in out.items()}); print(Counter(i['set'] for i in items))
