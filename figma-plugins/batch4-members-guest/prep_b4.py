# Batch 4 data preparation: Claude extraction specs (/home/claude/x/b4) -> plugin items
# Screens 22 Members & Permissions · 23 Remove Member · 24 Guest Access · 25 Custom Duration · 26 Guest QR Invitation ·
#         27 Revoke Invitation · 28 Guest Access Ended   (EN + AR = 14 main frames)
import json, copy, sys
exec(open('/home/claude/b2/prep_b2.py').read().split("# ---------- language")[0])  # helpers: S, T, find, at, setText, replace, inst, GRAY
B4 = '/home/claude/x/b4'
DURS = ['24h', '3d', '1w', 'c2h', 'c2d', 'c2w']
MEMBERS = ['rolan', 'hanan', 'haneen', 'mashael']
EMPTY = {'EN': 'No guest invitations yet', 'AR': 'لا توجد دعوات ضيوف حتى الآن'}
def B(L, j): return S(L, j, base=B4)
items = []
def part(L, setn, vname, spec, **kw): items.append({'kind': 'variant', 'group': 'part', 'L': L, 'set': f'MSE / Part / {L} / {setn}', 'name': vname, 'spec': spec, **kw})
def state(L, setn, vname, spec): items.append({'kind': 'variant', 'group': 'state', 'L': L, 'set': f'MSE / Screen / {L} / {setn}', 'name': vname, 'spec': spec})
def nodes(n):
    yield n
    for c in n.get('c', []): yield from nodes(c)
def hugv(n): n['hugv'] = 1; (n.get('s') or {}).pop('clip', None); (n.get('s') or {}).pop('fg', None)
def column(kids, gap, L):
    return {'x': kids[0]['x'], 'y': kids[0]['y'], 'w': max(k['w'] for k in kids), 'h': kids[-1]['y'] + kids[-1]['h'] - kids[0]['y'],
            's': {'d': 'flex', 'fd': 'column', 'gap': gap, 'cgap': gap, **({'dir': 'rtl'} if L == 'AR' else {})}, 'c': kids, 'hugv': 1}
def modal(spec):  # full-screen dim + dialog (already in Claude), as an overlay state
    m = find(spec, lambda n: n['w'] == 390 and n['h'] == 844 and (n.get('s') or {}).get('abs') and 'rgba(8, 24, 16' in str((n.get('s') or {}).get('bg')))
    assert m, 'modal not found'; w = copy.deepcopy(m[0]); w['s'] = dict(w['s']); w['s'].pop('abs', None); return w
def toast(spec, starts):
    t = find(spec, lambda n: T(n).startswith(starts)); assert t, starts
    node = copy.deepcopy(at(spec, t[1][:-1])); assert node['w'] > 300 and node['h'] < 100, (node['w'], node['h'])
    return {'x': 0, 'y': 0, 'w': 390, 'h': 844, 's': {'d': 'block'}, 'c': [node], 'nm': 'Toast'}
def scrollArea(spec): return at(spec, (0, 1))
def chipsRow(spec): return find(spec, lambda n: (n.get('s') or {}).get('d') in ('flex', 'grid') and len(n.get('c', [])) == 4 and all(c.get('tag') == 'button' for c in n['c']) and n['w'] > 300)

def growRows(group):
    """v4.1 — group (title + card) → the card stacks its rows; each row keeps Claude's height as its minimum
    (same vertical padding) and grows when the "Expires …" text needs more lines; text columns stack title + subtitle."""
    group['hugv'] = 1
    card = group['c'][-1]
    if not card.get('c'): return
    card['s'] = dict(card['s'], d='flex', fd='column'); card['hugv'] = 1
    for row in card['c']:
        st = row.get('s') or {}
        if st.get('d') != 'flex': continue
        kids = row.get('c', []); mx = max(k['h'] for k in kids)
        padv = max(0.0, (row['h'] - mx) / 2)
        pad = list(st.get('pad') or [0, 0, 0, 0]); pad[0] = pad[2] = round(padv, 1)
        row['s'] = dict(st, pad=pad, ai='center'); row['hugv'] = 1
        for col in kids:
            txt = [c for c in col.get('c', []) if 'text' in c]
            if (col.get('s') or {}).get('fg') and len(txt) == len(col.get('c', [])) and txt:
                gap = max(0.0, txt[1]['y'] - (txt[0]['y'] + txt[0]['h'])) if len(txt) > 1 else 0
                col['s'] = dict(col['s'], d='flex', fd='column', gap=round(gap, 1)); col['hugv'] = 1
                for t in txt: t['autoH'] = 1

summary = {}
for L in (sys.argv[1].split(',') if len(sys.argv) > 1 else ['EN', 'AR']):
    tb = 'MSE / Part / ' + L + ' / Tab Bar'
    base = B(L, 'mem_owner')
    # ---- 1. Tab Bar: owner · Members tab, added to the existing Batch 2 set (its 12 variants untouched)
    part(L, 'Tab Bar', 'role=owner, tab=members', copy.deepcopy(find(base, lambda n: n.get('tag') == 'nav')[0]), existingSet=1)
    # ---- 2. Members Body: the 16 member sets exactly as Claude draws them (counts, order, avatar colours)
    for mask in range(16):
        code = ''.join('0' if mask >> b & 1 else '1' for b in range(4))
        s = base if code == '1111' else B(L, f'mem_set_{code}')
        kids = copy.deepcopy(scrollArea(s)['c'][:2])
        assert (kids[0].get('s') or {}).get('d') == 'grid'
        part(L, 'Members Body', f'members={code}', column(kids, 12, L))
    # ---- 3. Duration chips: 24h · 3d · 1w · custom 2 hours / 2 days / 2 weeks
    for d, j in (('24h', 'gst_default'), ('3d', 'gst_3d'), ('1w', 'gst_1w'), ('c2w', 'gst_custom_set')):
        part(L, 'Duration Chips', f'duration={d}', copy.deepcopy(chipsRow(B(L, j))[0]))
    for d in ('c2h', 'c2d'):  # Claude's own label for that custom duration (the same unitLabel Claude puts on the chip and the invitation)
        lab = T(find(B(L, f'ls_s_{d}_aa'), lambda n: T(n).startswith(('Guest 3 · ', 'ضيف 3 · ')))[0]).split(' · ', 1)[1]
        c = copy.deepcopy(chipsRow(B(L, 'gst_custom_set'))[0]); last = c['c'][-1] if L == 'EN' else c['c'][-1]
        sel = [b for b in c['c'] if (b.get('s') or {}).get('bc') == 'rgb(11, 90, 30)'][0]
        setText(find(sel, lambda n: bool(T(n)))[0], lab); summary[(L, d)] = lab
        part(L, 'Duration Chips', f'duration={d}', c)
    # ---- 4. Invitation list (groups), every reachable combination; newest first as in Claude
    def groups(j):
        a = scrollArea(B(L, j)); ks = copy.deepcopy(a['c'][1:])
        return ks
    def listPart(name, ks, src):
        if not ks:  # approved empty state for a new home (no invitations yet); creating an invitation stays available
            ex = copy.deepcopy(groups('gst_default')[-1]); card = ex['c'][1]; row = card['c'][0]
            avatar, col = row['c'][0], row['c'][1]
            title = col['c'][0]; title['text'] = [dict(title['text'][0], t=EMPTY[L], c='rgb(91, 106, 98)')]
            title['y'] = col['y'] + (col['h'] - title['h']) / 2; col['c'] = [title]
            row['c'] = [avatar, col]   # no status badge in the empty state
            ks = [card]; card['nm'] = 'Empty state'
        for g in ks: growRows(g)   # v4.1: rows and their text columns grow with their content (no overflow in EN / AR)
        part(L, 'Invitation List', name, column(ks, 14, L), src=src, fix41=1)
    listPart('home=sample, new=none, guest1=active, newStatus=active', groups('gst_default'), 'gst_default')
    listPart('home=sample, new=none, guest1=revoked, newStatus=active', groups('gst_revoked_list'), 'gst_revoked_list')
    for d in DURS:
        for g1 in ('a', 'r'):
            for ns in ('a', 'r'):
                j = f'ls_s_{d}_{g1}{ns}'
                listPart(f'home=sample, new={d}, guest1={"active" if g1 == "a" else "revoked"}, newStatus={"active" if ns == "a" else "revoked"}', groups(j), j)
    listPart('home=new, new=none, guest1=active, newStatus=active', groups('ls_n_empty'), 'ls_n_empty')
    for d in DURS:
        for ns in ('a', 'r'):
            j = f'ls_n_{d}_{ns}'
            listPart(f'home=new, new={d}, guest1=active, newStatus={"active" if ns == "a" else "revoked"}', groups(j), j)
    # ---- screen states
    s = copy.deepcopy(base); sc = scrollArea(s)
    sc['c'][:2] = [inst(column(copy.deepcopy(sc['c'][:2]), 12, L), f'MSE / Part / {L} / Members Body', {}, {'members': 'memberSet'})]
    nv = find(s, lambda n: n.get('tag') == 'nav'); replace(s, nv[1], inst(nv[0], tb, {'role': 'owner', 'tab': 'members'}))
    state(L, 'Members & Permissions', 'view=default', s)
    for who in MEMBERS: state(L, 'Remove Member', f'state={who}', modal(B(L, 'mem_rm' if who == 'rolan' else f'mem_rm_{who}')))
    state(L, 'Remove Member', 'state=done', toast(B(L, 'mem_removed'), ('Member removed', 'تمت إزالة العضو')))
    s = B(L, 'gst_default'); sc = scrollArea(s)   # longest list ends at y ≈ 590 → fits the 390×844 frame, no scrolling needed
    ch = chipsRow(s); replace(s, ch[1], inst(ch[0], f'MSE / Part / {L} / Duration Chips', {}, {'duration': 'inviteDur'}))
    gk = sc['c'][1:]
    sc['c'] = sc['c'][:1] + [inst(column(copy.deepcopy(gk), 14, L), f'MSE / Part / {L} / Invitation List', {},
                                  {'home': 'inviteHome', 'new': 'newInvite', 'guest1': 'guest1Status', 'newStatus': 'newStatus'})]
    state(L, 'Guest Access', 'view=default', s)
    for u, j in (('hours', 'gst_custom_hours'), ('days', 'cu_days'), ('weeks', 'gst_custom_dlg')): state(L, 'Custom Duration', f'state={u}', modal(B(L, j)))
    m = modal(B(L, 'gst_custom_err'))   # approved: invalid value → Confirm disabled (Claude shows the same error text)
    btns = [n for n in nodes(m) if n.get('tag') == 'button']; cf = btns[-1]
    cf['s'] = dict(cf['s'], bg=GRAY['tile'], bc=GRAY['border']); cf['s'].pop('sh', None); cf['nm'] = 'Confirm (disabled)'
    for n in nodes(cf):
        if 'text' in n: n['text'] = [dict(r, c='rgb(152, 162, 179)') for r in n['text']]
    state(L, 'Custom Duration', 'state=error', m)
    qr = {'guest1': 'gst_qr', 's24h': 'gst_generated', 's3d': 'gst_gen_3d', 's1w': 'gst_gen_1w', 'sc2w': 'gst_gen_custom', 'sc2h': 'qr_s_c2h', 'sc2d': 'qr_s_c2d'}
    qr.update({f'n{d}': f'qr_n_{d}' for d in DURS})
    for k, j in qr.items(): state(L, 'Guest QR Invitation', f'invite={k}', modal(B(L, j)))
    state(L, 'Revoke Invitation', 'state=guest1', modal(B(L, 'gst_revoke_dlg')))
    state(L, 'Revoke Invitation', 'state=guest3', modal(B(L, 'rv_guest3')))
    state(L, 'Revoke Invitation', 'state=done', toast(B(L, 'gst_revoked'), ('Guest access revoked', 'تم إلغاء وصول الضيف')))
    state(L, 'Guest Access Ended', 'reason=revoked', B(L, 'ge_revoked'))
    state(L, 'Guest Access Ended', 'reason=expired', B(L, 'ge_expired_clean'))

NEW_VARS = {'memberSet': '1111', 'rmTarget': 'rolan', 'inviteDur': '24h', 'customState': 'weeks', 'newInvite': 'none', 'inviteHome': 'sample',
            'guest1Status': 'active', 'newStatus': 'active', 'qrInvite': 'guest1', 'revokeTarget': 'guest1', 'guestEndReason': 'revoked', 'primaryRole': 'owner'}
SCREENS = [('22', 'Members & Permissions', {}, 'plain'), ('23', 'Remove Member', {'state': 'rmTarget'}, 'overlay'), ('24', 'Guest Access', {}, 'plain'),
           ('25', 'Custom Duration', {'state': 'customState'}, 'overlay'), ('26', 'Guest QR Invitation', {'invite': 'qrInvite'}, 'overlay'),
           ('27', 'Revoke Invitation', {'state': 'revokeTarget'}, 'overlay'), ('28', 'Guest Access Ended', {'reason': 'guestEndReason'}, 'plain')]
screens = [{'kind': 'screen', 'L': L, 'num': n, 'title': t, 'set': f'MSE / Screen / {L} / {t}', 'bind': b, 'mode': m} for L in ['EN', 'AR'] for (n, t, b, m) in SCREENS]
out = {'parts': [i for i in items if i['group'] == 'part'], 'states': [i for i in items if i['group'] == 'state'], 'screens': screens, 'vars': NEW_VARS}
json.dump(out, open('/home/claude/b4/b4data.json', 'w'), ensure_ascii=False, separators=(',', ':'))
from collections import Counter
print({k: len(v) for k, v in out.items()}); print(Counter(i['set'] for i in items)); print(summary)
