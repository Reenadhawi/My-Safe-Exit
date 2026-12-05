# Batch 3 data preparation: Claude extraction specs (/home/claude/x/b3) -> plugin items
# Screens: 18 Fire Alert · 19 Emergency Mode · 20 Evacuation Route · 21 Call Civil Defense (EN + AR)
import json, copy, sys, re
exec(open('/home/claude/b2/prep_b2.py').read().split("# ---------- language")[0])  # helpers only: S, T, find, at, parent, setText, replace, inst, GRAY, OFFLINE_ROUTE
B3 = '/home/claude/x/b3'
ROOMS = ['bed1', 'bath', 'bed2', 'hall', 'majlis', 'lounge', 'kitchen', 'none']
RED = 'rgb(217, 45, 32)'
WIFI_OFF = '<svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#667085" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a15 15 0 0 1 5-3.3 M22 9a15 15 0 0 0-9-3.9 M5 12.5a10 10 0 0 1 3.5-2.1 M19 12.5a10 10 0 0 0-2.4-1.6 M8.5 16a5 5 0 0 1 5.5-1 M12 19.5h.01 M3 3l18 18"></path></svg>'
def B(L, j): return S(L, j, base=B3)
items = []
def part(L, setn, vname, spec, phase, bind=None):
    items.append({'kind': 'variant', 'group': 'part', 'phase': phase, 'L': L, 'set': f'MSE / Part / {L} / {setn}', 'name': vname, 'spec': spec})
def state(L, setn, vname, spec):
    items.append({'kind': 'variant', 'group': 'state', 'L': L, 'set': f'MSE / Screen / {L} / {setn}', 'name': vname, 'spec': spec})

isDot = lambda n: n.get('w') == 9 and n.get('h') == 9 and (n.get('s') or {}).get('bg') == RED
isIcon = lambda n: abs(n.get('w', 0) - 50) < 1 and abs(n.get('h', 0) - 50) < 1 and (n.get('s') or {}).get('bg') == 'rgba(255, 255, 255, 0.18)'
isNote = lambda n: (n.get('s') or {}).get('bg') == 'rgb(242, 244, 247)' and n.get('c') and n['w'] > 300
def pulse(spec, L):  # header dot + fire icon tile -> shared pulse parts (phase 1, bound later in Batch 6 by component interactions)
    for pred, name in ((isDot, 'Alert Dot'), (isIcon, 'Alert Icon')):
        while True:
            r = find(spec, lambda n: pred(n) and not n.get('inst'))
            if not r: break
            replace(spec, r[1], inst(r[0], f'MSE / Part / {L} / {name}'))
def hugv(n): n['hugv'] = 1; (n.get('s') or {}).pop('clip', None); (n.get('s') or {}).pop('fg', None)
def spacer(h): return {'x': 0, 'y': 0, 'w': 390, 'h': h, 's': {'d': 'block'}, 'nm': 'Header space'}
def noWarning(body):
    lg = find(body, lambda n: (n.get('s') or {}).get('d') == 'grid' and len(n.get('c', [])) == 4 and n['w'] >= 300 and (n.get('s') or {}).get('bg') == 'rgb(245, 248, 246)')
    assert lg, 'legend not found'
    lg[0]['c'] = [it for it in lg[0]['c'] if not any(('Warning' in T(x) or 'تحذير' in T(x)) for x in [it] + it.get('c', []))]
    assert len(lg[0]['c']) == 3
def plan(body, L):
    p = find(body, lambda n: n.get('svg') and abs(n['w'] - 348) < 2 and abs(n['h'] - 250) < 2)
    assert p, 'plan not found'
    replace(body, p[1], inst(p[0], 'MSE / Floor Plan', {'lang': L.lower(), 'view': 'route'}))
def greyCard(L, noRouteCard):  # approved: no stale route while the connection is lost
    g = copy.deepcopy(noRouteCard)
    g['s'] = dict(g['s'], bg=GRAY['tile'], bc=GRAY['border']); g['s'].pop('sh', None); g['h'] = 76; g['vis'] = 'offline'; g['nm'] = 'Route Unavailable — Connection Lost (offline)'
    row = g['c'][0]; row['h'] = 48; row['s'] = dict(row['s'], ai='center')
    ic = row['c'][0] if row['c'][0].get('w') == 48 else row['c'][-1]
    tx = row['c'][1] if ic is row['c'][0] else row['c'][0]
    ic['s'] = dict(ic['s'], bg='rgb(255, 255, 255)'); sv = ic['c'][0]; sv['svg'] = WIFI_OFF
    title = tx['c'][0]; tx['c'] = [title]; tx['h'] = 48
    title['text'] = [dict(title['text'][0], t=OFFLINE_ROUTE[L], c=GRAY['text'], fs=15.5, fw='800')]
    title.update(fs=15.5, fw='800', lh='21px', h=42, ws='normal', y=row['y'] + 3)
    return g
def shiftY(n, dy):
    n['y'] = n['y'] + dy
    for c in n.get('c', []): shiftY(c, dy)
def kindOf(card):
    bc = (card.get('s') or {}).get('bc')
    return 'none' if bc == 'rgb(250, 212, 207)' else ('unknown' if bc == 'rgb(29, 95, 211)' else 'ok')
def body(L, j, locPart=False):
    s = B(L, j); scr = at(s, (0, 1)); kids = scr['c']
    start = 2 if kids[1].get('tag') == 'button' and kids[0].get('s', {}).get('clip') else 0  # Emergency: skip fire card + call button
    ks = copy.deepcopy(kids[start:])
    b = {'x': 20, 'y': ks[0]['y'], 'w': 350, 'h': ks[-1]['y'] + ks[-1]['h'] - ks[0]['y'], 's': {'d': 'flex', 'fd': 'column', 'gap': 12, 'cgap': 12, **({'dir': 'rtl'} if L == 'AR' else {})}, 'c': ks, 'hugv': 1}
    plan(b, L); noWarning(b)
    k = kindOf(ks[0])
    if k in ('ok', 'none'):
        ks[0]['vis'] = 'online'; ks[0]['nm'] = ('Recommended route' if k == 'ok' else 'No Route Available') + ' (online)'
        g = greyCard(L, NOROUTE[L]); shiftY(g, ks[0]['y'] - g['y']); ks.insert(1, g)  # v3.1: move the card together with its icon and text
    if locPart and k != 'unknown':
        loc = ks[-1]; assert (loc.get('s') or {}).get('bg') == 'rgb(235, 242, 254)'
        ks[-1] = inst(loc, f'MSE / Part / {L} / Location Card', {}, {'room': 'room'})
    return b, k

NOROUTE = {}
summary = {}
for L in ['EN', 'AR']:
    NOROUTE[L] = copy.deepcopy(at(B(L, 'em_fireHall_bed1'), (0, 1, 2)))
    # ---- phase 1 parts: pulse
    fa = B(L, 'fa_fire_on'); dot = find(fa, isDot)[0]; icon = find(fa, isIcon)[0]
    for ph in ('1', '2'):
        d = copy.deepcopy(dot); d['s'] = dict(d['s']); d['s'].pop('op', None)
        if ph == '2': d['s']['op'] = 0.25
        part(L, 'Alert Dot', f'phase={ph}', d, 1)
        ic = copy.deepcopy(icon); ic['s'] = dict(ic['s']); ic['s'].pop('sh', None)
        if ph == '2': ic['s']['sh'] = 'rgba(255, 255, 255, 0.3) 0px 0px 0px 8px'
        part(L, 'Alert Icon', f'phase={ph}', ic, 1)
    # ---- phase 2 parts: headers and route sections
    h = copy.deepcopy(at(B(L, 'em_fire_bed2'), (0, 0))); pulse(h, L); h['s'] = dict(h['s'], bg='rgb(255, 255, 255)')
    part(L, 'Emergency Header', 'state=default', h, 2)
    for st, j in (('normal', 'rt_normal_bed2'), ('recovered', 'rt_recovered_bed2'), ('recoveredDismissed', 'rt_recovered_bed2'), ('offline', 'rt_offline_bed2')):
        h = copy.deepcopy(at(B(L, j), (0, 0))); h['s'] = dict(h['s'], bg='rgb(255, 255, 255)')
        part(L, 'Route Header', f'status={st}', h, 2)
    for sc in ('fire', 'fireHall'):
        for r in ROOMS:
            b, k = body(L, f'em_{sc}_{r}'); summary[(L, 'em', sc, r)] = k
            part(L, 'Emergency Route', f'scenario={sc}, room={r}', b, 2)
    for r in ROOMS:
        b, k = body(L, f'rt_normal_{r}', locPart=True); summary[(L, 'rt', r)] = k
        part(L, 'Evacuation Route Body', f'room={r}', b, 2)
    # ---- screen states
    for sc in ('fire', 'fireHall'):
        s = B(L, f'fa_{sc}_off'); sec = copy.deepcopy(find(s, lambda n: n.get('tag') == 'section' and n['h'] == 844 and (n.get('s') or {}).get('abs'))[0])
        sec['s'] = dict(sec['s']); sec['s'].pop('abs', None); sec['s'].pop('sh', None)
        pulse(sec, L)
        n = find(sec, isNote)[0]; n['vis'] = 'offline'; n['nm'] = 'Connection Lost note (offline)'
        card = find(sec, lambda q: (q.get('s') or {}).get('clip') and q['w'] == 350 and q.get('c'))[0]; hugv(card)
        assert 'Last update' in json.dumps(n) or 'آخر تحديث' in json.dumps(n, ensure_ascii=False)
        state(L, 'Fire Alert', f'status={sc}', sec)
    for sc in ('fire', 'fireHall'):
        s = B(L, {'fire': 'em_fire_bed2_off', 'fireHall': 'em_fireHall_bed1_off'}[sc]); s['s'] = dict(s['s']); s['s'].pop('clip', None)
        sec = at(s, (0,)); sec['c'][0] = spacer(sec['c'][0]['h'])
        scr = sec['c'][1]; hugv(scr); hugv(sec); s['hugv'] = 1
        card = scr['c'][0]; hugv(card); pulse(card, L)
        n = find(card, isNote)[0]; n['vis'] = 'offline'; n['nm'] = 'Connection Lost note (offline)'
        b = scr['c'][2]
        scr['c'] = scr['c'][:2] + [inst({'x': 20, 'y': b['y'], 'w': 350, 'h': 600}, f'MSE / Part / {L} / Emergency Route', {}, {'scenario': 'scenario', 'room': 'room'})]
        state(L, 'Emergency Mode', f'status={sc}', s)
    s = B(L, 'rt_normal_bed2'); s['s'] = dict(s['s']); s['s'].pop('clip', None)
    sec = at(s, (0,)); sec['c'][0] = spacer(sec['c'][0]['h']); scr = sec['c'][1]; hugv(scr); hugv(sec); s['hugv'] = 1
    scr['c'] = [inst({'x': 20, 'y': scr['c'][0]['y'], 'w': 350, 'h': 600}, f'MSE / Part / {L} / Evacuation Route Body', {}, {'room': 'room'})]
    state(L, 'Evacuation Route', 'view=default', s)
    s = B(L, 'call_em'); w = copy.deepcopy(find(s, lambda n: n['w'] == 390 and n['h'] == 844 and (n.get('s') or {}).get('abs') and 'rgba(8, 24, 16' in str((n.get('s') or {}).get('bg')))[0])
    w['s'] = dict(w['s']); w['s'].pop('abs', None); state(L, 'Call Civil Defense', 'state=confirm', w)
    s = B(L, 'call_done_em'); t = find(s, lambda n: T(n).startswith(('Simulated call to', 'اتصال تجريبي بالرقم')))
    toast = copy.deepcopy(at(s, t[1][:-1])); assert toast['w'] > 300 and toast['h'] < 100
    state(L, 'Call Civil Defense', 'state=simulated', {'x': 0, 'y': 0, 'w': 390, 'h': 844, 's': {'d': 'block'}, 'c': [toast], 'nm': 'Simulated call toast'})

SCREENS = [('18', 'Fire Alert', {'status': 'scenario'}, None, 'plain'), ('19', 'Emergency Mode', {'status': 'scenario'}, ('Emergency Header', {}), 'scroll'),
           ('20', 'Evacuation Route', {}, ('Route Header', {'status': 'homeStatus'}), 'scroll'), ('21', 'Call Civil Defense', {}, None, 'overlay')]
screens = [{'kind': 'screen', 'L': L, 'num': n, 'title': t, 'set': f'MSE / Screen / {L} / {t}', 'bind': b,
            **({'header': f'MSE / Part / {L} / {h[0]}', 'headerBind': h[1]} if h else {}), 'mode': m} for L in ['EN', 'AR'] for (n, t, b, h, m) in SCREENS]
for i in items:  # v3.1 fix flags
    if i['set'].endswith('/ Evacuation Route Body') and i['name'] != 'room=none': i['fix31'] = 'refresh'
    if i['set'].endswith(('/ Emergency Mode', '/ Evacuation Route')) and i['group'] == 'state': i['fix31'] = 'hug'
out = {'parts': [i for i in items if i['group'] == 'part'], 'states': [i for i in items if i['group'] == 'state'], 'screens': screens}
json.dump(out, open('/home/claude/b3/b3data.json', 'w'), ensure_ascii=False, separators=(',', ':'))
from collections import Counter
print({k: len(v) for k, v in out.items()}); print(Counter(i['set'] for i in items))
print('route kinds', {k: v for k, v in summary.items() if k[0] == 'EN'})
