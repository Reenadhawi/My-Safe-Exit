# Batch 2 data preparation: Claude extraction specs -> plugin items (parts, screen states, screen frames, Home Ready refresh)
import json, copy, subprocess, sys, re
SP = '/home/claude/x/b2'
B1 = '/home/claude/x/specs'
ROOMS = ['bed1', 'bath', 'bed2', 'hall', 'majlis', 'lounge', 'kitchen']
EXIT = {'bed1': 1, 'bath': 2, 'bed2': 2, 'hall': 1, 'majlis': 1, 'lounge': 2, 'kitchen': 2}
STATUS = ['normal', 'recovered', 'recoveredDismissed', 'offline', 'fire', 'fireHall']
ROLES = ['owner', 'member', 'guest']
OFFLINE_ROUTE = {'EN': 'Route Unavailable — Connection Lost', 'AR': 'المسار غير متاح — فقد الاتصال'}
GRAY = {'tile': 'rgb(242, 244, 247)', 'border': 'rgb(208, 213, 221)', 'icon': 'rgb(255, 255, 255)', 'stroke': '#667085', 'text': 'rgb(71, 84, 103)'}

def mini(path):
    subprocess.run(['python3', '/home/claude/figjs/minspec2.py', path, '/tmp/_m.json'], capture_output=True, check=True)
    return json.load(open('/tmp/_m.json'))
cache = {}
def S(L, j, base=SP):
    k = (L, j, base)
    if k not in cache: cache[k] = mini(f'{base}/{L.lower()}/{j}.json')
    return copy.deepcopy(cache[k])
def T(n): return ''.join(r['t'] for r in n.get('text', [])).strip()
def find(n, pred, path=()):
    if pred(n): return n, path
    for i, c in enumerate(n.get('c', [])):
        r = find(c, pred, path + (i,))
        if r: return r
    return None
def at(n, path):
    for i in path: n = n['c'][i]
    return n
def parent(root, path): return at(root, path[:-1])
def setText(n, new):
    n['text'] = [dict(n['text'][0], t=new)]
def replace(root, path, newnode):
    p = parent(root, path); p['c'][path[-1]] = newnode
def inst(node, name, props=None, bind=None):
    return {'inst': name, 'props': props or {}, 'bind': bind or {}, 'x': node['x'], 'y': node['y'], 'w': node['w'], 'h': node['h'], **({'s': {k: v for k, v in node.get('s', {}).items() if k in ('abs', 'fg', 'as')}} if node.get('s') else {})}
def wrap(textnode):  # text value -> hug-height container so variants can differ in length
    return {'x': textnode['x'], 'y': textnode['y'], 'w': textnode['w'], 'h': textnode['h'], 's': {'d': 'flex', 'fd': 'row', 'ai': 'center', **({'dir': 'rtl'} if textnode.get('s', {}).get('dir') == 'rtl' else {})}, 'c': [textnode], 'hug': 1}

# ---------- language data taken from Claude itself ----------
LD = {}
for L in ['EN', 'AR']:
    sel = S(L, 'sel_normal_none')
    g, gp = find(sel, lambda n: n.get('s', {}).get('d') == 'grid')
    names = [T(find(ch, lambda n: bool(T(n)))[0]) for ch in g['c']]
    dash = S(L, 'dash_owner_normal_bed2'); dash1 = S(L, 'dash_owner_normal_bed1'); dashN = S(L, 'dash_owner_normal_none')
    grid, grp = find(dash, lambda n: n.get('s', {}).get('d') == 'grid' and len(n.get('c', [])) == 4)
    val = lambda d, i: at(d, grp + (i, 1, 1))
    LD[L] = {'rooms': dict(zip(ROOMS, names)), 'exit2': T(val(dash, 2)), 'exit1': T(val(dash1, 2)), 'noneLoc': T(val(dashN, 1)), 'noneRoute': T(val(dashN, 2)), 'gridPath': grp}
    assert len(names) == 7, names
print({L: LD[L]['rooms'] for L in LD}, file=sys.stderr)

items = []
def part(L, setn, vname, spec, hug=False):
    items.append({'kind': 'variant', 'group': 'part', 'L': L, 'set': f'MSE / Part / {L} / {setn}', 'name': vname, 'spec': spec, **({'hug': 1} if hug else {})})
def state(L, setn, vname, spec):
    items.append({'kind': 'variant', 'group': 'state', 'L': L, 'set': f'MSE / Screen / {L} / {setn}', 'name': vname, 'spec': spec})

def navOf(spec): return find(spec, lambda n: n.get('tag') == 'nav')
def bellOf(spec, L):
    lab = {'EN': 'Notifications', 'AR': 'الإشعارات'}[L]
    return find(spec, lambda n: n.get('tag') == 'button' and n.get('label') == lab and n['w'] <= 48)

for L in ['EN', 'AR']:
    ld = LD[L]; rn = ld['rooms']
    # Tab Bar: role x tab
    srcs = {('owner', 'home'): 'dash_owner_normal_bed2', ('owner', 'sensors'): 'sens_owner_normal', ('owner', 'plan'): 'plan_normal_bed2', ('owner', 'notifs'): 'notif_owner_normal',
            ('member', 'home'): 'dash_member_normal_bed2', ('member', 'sensors'): 'sens_member_normal', ('member', 'plan'): 'plan_member_normal_bed2', ('member', 'notifs'): 'notif_member_normal',
            ('guest', 'home'): 'dash_guest_normal_bed2', ('guest', 'sensors'): 'dash_guest_normal_bed2', ('guest', 'plan'): 'plan_guest_normal_bed2', ('guest', 'notifs'): 'notif_guest_normal'}
    for (role, tab), j in srcs.items(): part(L, 'Tab Bar', f'role={role}, tab={tab}', navOf(S(L, j))[0])
    # Bell (badge follows unread count)
    for cnt, j in [('0', 'dash_member_normal_bed2'), ('1', 'dash_owner_normal_bed2'), ('2', 'dash_owner_fire_bed2')]: part(L, 'Bell', f'unread={cnt}', bellOf(S(L, j), L)[0])
    # Notifications tile value
    for cnt, j in [('0', 'dash_member_normal_bed2'), ('1', 'dash_owner_normal_bed2'), ('2', 'dash_owner_fireEnded_bed2')]:
        d = S(L, j); g, gp = find(d, lambda n: n.get('s', {}).get('d') == 'grid' and len(n.get('c', [])) == 4)
        part(L, 'Notifications Count', f'unread={cnt}', wrap(at(g, (3, 1, 1))), True)
    # Location value / Route value (dashboard tiles)
    d = S(L, 'dash_owner_normal_bed2'); dn = S(L, 'dash_owner_normal_none'); gp = ld['gridPath']
    for r in ROOMS + ['none']:
        lv = copy.deepcopy(at(dn if r == 'none' else d, gp + (1, 1, 1)));
        if r != 'none': setText(lv, rn[r])
        part(L, 'Location Value', f'room={r}', wrap(lv), True)
        rv = copy.deepcopy(at(dn if r == 'none' else d, gp + (2, 1, 1)))
        if r != 'none': setText(rv, ld['exit%d' % EXIT[r]])
        part(L, 'Route Value', f'room={r}', wrap(rv), True)
    # Location card (Floor Plan screen)
    pl = S(L, 'plan_normal_bed2'); pln = S(L, 'plan_normal_none')
    lab = T(at(d, gp + (1, 1, 0)))  # "My Current Location"
    cardOf = lambda s: find(s, lambda n: n.get('s', {}).get('bg') and n['w'] >= 340 and lab in json.dumps(n, ensure_ascii=False) and n['h'] < 200)
    for r in ROOMS + ['none']:
        c = copy.deepcopy(cardOf(pln if r == 'none' else pl)[0])
        if r != 'none':
            t, tp = find(c, lambda n: T(n) == rn['bed2']); setText(t, rn[r])
        part(L, 'Location Card', f'room={r}', c)
    # Select screen parts
    sb = S(L, 'sel_normal_bed2'); sn = S(L, 'sel_normal_none')
    hdr = lambda s: find(s, lambda n: n.get('text') and n['y'] < 100 and n['y'] > 60)
    cfm = lambda s: find(s, lambda n: n.get('text') and n['y'] > 560 and n['h'] < 30)
    btnOf = lambda s: find(s, lambda n: n.get('tag') == 'button' and n['y'] > 560 and n['w'] > 300)
    # v2.3: Last Selected takes the full free width of its row (no early wrap); Confirm Label is the whole confirm button
    def lastSel(h):
        w = 326.0
        if h.get('s', {}).get('dir') == 'rtl': h['x'] = h['x'] + h['w'] - w
        h['w'] = w
        return wrap(h)
    def confirmBtn(src, r):
        b = copy.deepcopy(btnOf(src)[0]); t = find(b, lambda n: bool(T(n)))[0]
        if r != 'none':
            w0 = t['w']; setText(t, T(t).replace(rn['bed2'], rn[r]))
            est = w0 * len(T(t)) / len(T(t).replace(rn[r], rn['bed2']))
            if est > 280:  # long room name: two centred lines inside the button, as the browser wraps it
                t.update(w=285.0, h=37.2, ws='normal'); t['x'] = b['x'] + (b['w'] - 314) / 2 + 29
        else:  # no pending room: disabled look, Claude's own text, no room name
            b['s'] = dict(b['s'], bg=GRAY['tile'], bc=GRAY['border']); b['s'].pop('sh', None)
            t['text'] = [dict(x, c='rgb(152, 162, 179)') for x in t['text']]
            for c in b['c']:
                if c.get('svg'): c['svg'] = c['svg'].replace('#FFFFFF', '#98A2B3')
        b['s'].pop('abs', None); return b
    gridOf = lambda s: find(s, lambda n: n.get('s', {}).get('d') == 'grid')
    gb, gbp = gridOf(sb); gnone, _ = gridOf(sn)
    selChip = gb['c'][2]  # Bedroom 2 selected in sel_normal_bed2
    for r in ROOMS + ['none']:
        h = copy.deepcopy(hdr(sn if r == 'none' else sb)[0])
        if r != 'none': setText(h, T(h).replace(rn['bed2'], rn[r]))
        part(L, 'Last Selected', f'room={r}', lastSel(h), True)
        part(L, 'Confirm Label', f'pendingRoom={r}', confirmBtn(sn if r == 'none' else sb, r), False)
        g = copy.deepcopy(gnone)
        if r != 'none':
            i = ROOMS.index(r); ch = g['c'][i]
            ch['s'] = dict(ch['s'], **{k: selChip['s'][k] for k in ('bg', 'bw', 'bc') if k in selChip['s']})
            dot = ch['c'][0]; dot['s'] = dict(dot.get('s', {}), **{k: v for k, v in selChip['c'][0].get('s', {}).items() if k in ('bg', 'bw', 'bc', 'sh')})
            tx = ch['c'][1] if len(ch['c']) > 1 else find(ch, lambda n: bool(T(n)))[0]
            stx = selChip['c'][1] if len(selChip['c']) > 1 else find(selChip, lambda n: bool(T(n)))[0]
            tx['text'] = [dict(tx['text'][0], c=stx['text'][0]['c'], fw=stx['text'][0]['fw'])]
        part(L, 'Room List', f'pendingRoom={r}', g)

    # ---------- screen states ----------
    def common(spec, tab):
        nv = navOf(spec)
        if nv: replace(spec, nv[1], inst(nv[0], f'MSE / Part / {L} / Tab Bar', {'tab': tab}, {'role': 'role'}))
        b = bellOf(spec, L)
        if b: replace(spec, b[1], inst(b[0], f'MSE / Part / {L} / Bell', {}, {'unread': 'unread'}))
        return spec
    def planSvg(spec, view):
        p = find(spec, lambda n: n.get('svg') and abs(n['w'] - 348) < 2 and abs(n['h'] - 250) < 2)
        replace(spec, p[1], inst(p[0], 'MSE / Floor Plan', {'lang': L.lower(), 'view': view}))
    MODE = {'normal': 'normal', 'recovered': 'fireEnded', 'recoveredDismissed': 'fireEnded_dismissed', 'offline': 'offline', 'fire': 'fire', 'fireHall': 'fireHall'}
    # Dashboard
    for role in ROLES:
        for st in STATUS:
            j = f'dash_{role}_fireEnded_dismissed' if st == 'recoveredDismissed' else f'dash_{role}_{MODE[st]}_bed2'
            s = S(L, j); g = find(s, lambda n: n.get('s', {}).get('d') == 'grid' and len(n.get('c', [])) in (1, 4) and n['w'] >= 340)
            if g:
                gn, gpth = g
                if len(gn['c']) == 4:
                    replace(s, gpth + (1, 1, 1), inst(at(gn, (1, 1, 1)), f'MSE / Part / {L} / Location Value', {}, {'room': 'room'}))
                    tile = gn['c'][2]
                    if st == 'offline':  # approved: grey card, no exit number, no stale route
                        tile['s'] = dict(tile['s'], bg=GRAY['tile'], bc=GRAY['border']); tile['s'].pop('sh', None)
                        ib = tile['c'][0]; ib['s'] = dict(ib.get('s', {}), bg=GRAY['icon'])
                        for sv in [x for x in [ib] + ib.get('c', []) if x.get('svg')]: sv['svg'] = re.sub(r'stroke="#[0-9A-Fa-f]{3,6}"', 'stroke="%s"' % GRAY['stroke'], sv['svg'])
                        v = at(tile, (1, 1)); v['text'] = [dict(v['text'][0], t=OFFLINE_ROUTE[L], c=GRAY['text'], fs=13)]; v['fs'] = 13; v.pop('lh', None); v['ws'] = 'normal'; v['h'] = 36
                    else:
                        replace(s, gpth + (2, 1, 1), inst(at(gn, (2, 1, 1)), f'MSE / Part / {L} / Route Value', {}, {'room': 'room'}))
                replace(s, gpth + (len(gn['c']) - 1, 1, 1), inst(at(gn, (len(gn['c']) - 1, 1, 1)), f'MSE / Part / {L} / Notifications Count', {}, {'unread': 'unread'}))
            state(L, 'Dashboard', f'role={role}, status={st}', common(s, 'home'))
    # Sensor Status
    for st in STATUS:
        for sm in ['open', 'closed']:
            base = {'normal': 'normal', 'recovered': 'normal', 'recoveredDismissed': 'normal', 'offline': 'offline', 'fire': 'fire', 'fireHall': 'fireHall'}[st]
            j = f'sens_owner_{base}' if sm == 'open' else ('sens_owner_collapsed' if base == 'normal' else f'sens_owner_collapsed_{base}')
            state(L, 'Sensor Status', f'status={st}, smoke={sm}', common(S(L, j), 'sensors'))
    # View Floor Plan
    wa = {'EN': 'Warning Area', 'AR': None}
    for st in STATUS:
        base = {'normal': 'normal', 'recovered': 'normal', 'recoveredDismissed': 'normal', 'offline': 'offline', 'fire': 'fire', 'fireHall': 'fireHall'}[st]
        s = S(L, f'plan_{base}_bed2'); common(s, 'plan'); planSvg(s, 'view')
        c = cardOf(s); replace(s, c[1], inst(c[0], f'MSE / Part / {L} / Location Card', {}, {'room': 'room'}))
        # approved: remove "Warning Area" from the legend (4th legend item: orange swatch)
        lg = find(s, lambda n: n.get('s', {}).get('d') == 'grid' and len(n.get('c', [])) == 4 and n['w'] >= 300)
        if lg: lg[0]['c'] = [it for it in lg[0]['c'] if not any((x.get('s') or {}).get('bg') in ('rgb(254, 223, 137)', 'rgb(253, 225, 166)', 'rgb(254, 240, 199)') or 'Warning' in T(x) or 'تحذير' in T(x) for x in [it] + it.get('c', []))]
        state(L, 'View Floor Plan', f'status={st}', s)
    # Select My Location
    for st in STATUS:
        base = {'normal': 'normal', 'recovered': 'normal', 'recoveredDismissed': 'normal', 'offline': 'offline', 'fire': 'fire', 'fireHall': 'fireHall'}[st]
        s = S(L, f'sel_{base}_bed2'); planSvg(s, 'select')
        h = find(s, lambda n: n.get('text') and rn['bed2'] in T(n) and n['h'] < 30 and n['w'] > 150)  # header line
        hn = dict(h[0], w=326.0, x=(h[0]['x'] + h[0]['w'] - 326.0) if h[0].get('s', {}).get('dir') == 'rtl' else h[0]['x'])
        replace(s, h[1], inst(hn, f'MSE / Part / {L} / Last Selected', {}, {'room': 'room'}))
        g = find(s, lambda n: n.get('s', {}).get('d') == 'grid'); replace(s, g[1], inst(g[0], f'MSE / Part / {L} / Room List', {}, {'pendingRoom': 'pendingRoom'}))
        cf = find(s, lambda n: n.get('tag') == 'button' and n['y'] > 560 and n['w'] > 300)  # v2.3: the confirm button itself (plan room labels untouched)
        replace(s, cf[1], inst(cf[0], f'MSE / Part / {L} / Confirm Label', {}, {'pendingRoom': 'pendingRoom'}))
        state(L, 'Select My Location', f'status={st}', s)
    # Notifications
    for role in ROLES:
        for st in STATUS:
            m = {'normal': 'normal', 'recovered': 'fireEnded', 'recoveredDismissed': 'fireEnded', 'offline': 'offline', 'fire': 'fire', 'fireHall': 'fireHall'}[st]
            state(L, 'Notifications', f'role={role}, status={st}, list=default', common(S(L, f'notif_{role}_{m}'), 'notifs'))
        state(L, 'Notifications', f'role={role}, status=normal, list=allRead', common(S(L, f'notif_{role}_allread'), 'notifs'))
        state(L, 'Notifications', f'role={role}, status=normal, list=cleared', common(S(L, f'notif_{role}_cleared'), 'notifs'))

# screen frames (5 per language)
SCREENS = [('13', 'Dashboard', {'role': 'role', 'status': 'homeStatus'}), ('14', 'Sensor Status', {'status': 'homeStatus', 'smoke': 'smokeGroup'}),
           ('15', 'View Floor Plan', {'status': 'homeStatus'}), ('16', 'Select My Location', {'status': 'homeStatus'}),
           ('17', 'Notifications', {'role': 'role', 'status': 'homeStatus', 'list': 'notifList'})]
screens = [{'kind': 'screen', 'L': L, 'num': n, 'title': t, 'set': f'MSE / Screen / {L} / {t}', 'bind': b} for L in ['EN', 'AR'] for (n, t, b) in SCREENS]
# Home Ready refresh (Batch 1 frames, same ids) with the corrected converter
refresh = [{'kind': 'refresh', 'L': L, 'name': f'{L} / 08 Home Ready', 'spec': mini(f'{B1}/{L.lower()}/ready.json')} for L in ['EN', 'AR']]
for i in items:
    if i['set'].endswith(('/ Last Selected', '/ Confirm Label', '/ Select My Location')): i['v23'] = 1
out = {'parts': [i for i in items if i['group'] == 'part'], 'states': [i for i in items if i['group'] == 'state'], 'screens': screens, 'refresh': refresh}
json.dump(out, open('/home/claude/b2/b2data.json', 'w'), ensure_ascii=False, separators=(',', ':'))
from collections import Counter
print({k: len(v) for k, v in out.items()}, Counter(i['set'] for i in items))
