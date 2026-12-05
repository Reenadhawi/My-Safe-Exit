# Batch 6 — wiring requirements recorded during Batch 1–2 review

1. `unread` (0/1/2) is set on every change of role / homeStatus / notifList, following Claude:
   owner normal 1 · owner recovered/offline/fire/fireHall 2 · member normal 0 · member fire/fireHall/offline 1 ·
   guest normal 0 · guest fire 1 · Mark all read / Clear history → 0.
2. `notifList` returns to `default` when `homeStatus` changes (a new alert arrives, as in Claude).
3. Per-account location: on log in / account switch, `room` ← `loc_<account>`; on Confirm Location, `loc_<account>` ← `pendingRoom`
   and `room` ← `pendingRoom`. New account (demo) starts with `none`. Entering Select My Location sets `pendingRoom` ← `room`.
4. `homeStatus`, `scenario`, `isFire/notFire`, `offline/online`, `recovered` change together (F / H / N / X / E / D shortcuts).
5. Guests never reach Sensor Status (Claude redirects to Home); navigation must not offer it.
6. All navigations, transitions and the QR scan-line animation; full Present test of every state above.
7. Fixed times are accepted for the academic prototype; Arabic font switch (Noto → IBM Plex Sans Arabic) in the final review.

## Select My Location (added with v2.3)
- Confirm button (part "Confirm Label", bound to pendingRoom): when pendingRoom = none it has no action (disabled); otherwise
  On click → set room = pendingRoom (and loc_<account> = pendingRoom), then go back.
- Room chips set pendingRoom only; room changes only on Confirm.

## Final review notes (from v2.3 test)
- EN Confirm button, long names (Guest Reception Room, Family Living Room): text wraps to two lines and the ✓ sits at the
  right edge instead of before the text. Fix later in the 2 EN variants only (pendingRoom=majlis, lounge).
- EN "Last Manually Selected Location: Guest Reception Room" wraps to two lines (expected for this length).

## Batch 3 — Fire Alert & Emergency Mode (recorded at extraction, before build)
All fire, route and call behaviour is an academic simulation, not a certified evacuation system.
1. Emergency-first: App Icon / fire notification / log in → if isFire = true go to 19 Emergency Mode (no Dashboard first);
   otherwise Dashboard. (Claude: launchTarget / loginTarget → 'route' while a fire is active.)
2. F / H shortcuts inside the app: set the fire scenario, then open 18 Fire Alert (overlay, after 0.9 s, smart animate).
   N returns to normal and closes the alert; X closes the app (Device Home); E / D keep their Batch 2 meaning.
3. 18 Fire Alert: Home button → 13 Dashboard (alert closed); Call Civil Defense · 998 → 21 Call Civil Defense (overlay);
   Open Evacuation Route (directly under the call button) → 19 Emergency Mode.
4. 19 Emergency Mode: no Back button; the only header button is Home → Dashboard. Call → 21 overlay.
   Room chips (location unknown) and the plan set room directly (Claude setRoom(r, true)), and loc_<account> ← room.
   Confirm (location card) → toast "Location confirmed" (Claude confirmCurrent; room unchanged).
   Change Location → 16 Select My Location (pendingRoom ← room); its Confirm returns back to Emergency Mode.
5. 20 Evacuation Route (no fire): Back → previous screen; Change Location → 16 Select My Location.
   Dashboard Recommended Route card → 20 when not on fire, 19 when on fire.
6. 21 Call Civil Defense: Simulate Call 998 → close overlay, show the toast "Simulated call to 998 · no real call was made"
   (state=simulated) for about 2.5 s; Cancel → close overlay. No real call, no tel: link.
7. Pulse and visual alerts, looping in Present: header dot blink 1.2 s (opacity 1 ↔ 0.25); fire icon ring pulse 1.8 s;
   plan hazard pulse (Batch 0 "MSE / Plan / Hazard Pulse" phase 1 ↔ 2). Use After delay + Smart animate between the
   phase variants of the pulse parts (component-level interactions, so every instance animates).
8. Entry animations as in Claude: screens fade-up 260 ms; dialog scale-in 360 ms; toast fade-up 220 ms.
9. Vertical scroll: 19 Emergency Mode and 20 Evacuation Route content is taller than 844 → frame 390×844 with vertical
   scrolling, header fixed. Same check to be done for 13 Dashboard and 14 Sensor Status (content to ~980 px).
10. Offline during a fire (offline = true): no route is shown as current/safe — the grey card
    "Route Unavailable — Connection Lost" replaces the route, and the plan route line is hidden (Batch 0 already binds it to online).

## Batch 3 — added after the visual review (v3.0)
11. Overlay settings for 21 Call Civil Defense: open as overlay, position top-left (0,0), "Close when clicking outside" OFF,
    no extra background (the state already has the 50 % dim), so the screen behind cannot be used while it is open.
    Simulate Call 998 → Change to state=simulated (smart animate 220 ms) → After delay 2500 ms → Close overlay.
    Cancel → Close overlay. The screen behind (Fire Alert / Emergency Mode) keeps its state.
12. Emergency Mode is shown only while isFire = true; 20 Evacuation Route only while isFire = false. The Home button in
    Fire Alert / Emergency Mode goes to 13 Dashboard, which stays in its fire state (no false "safe" state; the red
    emergency bar of the Dashboard leads back to Emergency Mode).
13. Fire Alert pending: F / H set the scenario, then the alert opens after 0.9 s (After delay 900 ms, smart animate 350 ms).
14. Pulse parts: Alert Dot phase 1 → 2 (After delay 600 ms, dissolve) → 1 (600 ms); Alert Icon phase 1 → 2 (900 ms) → 1 (900 ms).
15. Offline is not the end of a fire: offline only toggles online/offline; scenario / isFire / homeStatus keep the fire values.
16. Change Location from Emergency Mode keeps the fire scenario; Select My Location's Confirm returns to Emergency Mode.
17. Variant props bound to `scenario` keep their last fire value while scenario = normal (Figma ignores values that are not
    options); this is harmless because those frames are only reachable during a fire.

## Batch 4 — Members & Guest Access (recorded at extraction, before build)
1. Owner only: 22 Members & Permissions and 24 Guest Access (Claude OWNER_ONLY). Member / Guest never reach them; the Members tab
   exists only in the owner tab bar; Settings → "Manage Guest Access" only for the owner (Batch 5).
2. Remove member: trash icon on a Member row (never on the Home Owner) → 23 Remove Member overlay (rmTarget ← that member).
   Cancel → close. Remove → memberRemoved ← rmTarget, toast "Member removed successfully" ~2.5 s; the removed account loses
   home, role and its saved location (loc_<account> ← none).
3. Guest Access: duration chips set inviteDur (24 Hours default · 3 Days · 1 Week · Custom → 25 Custom Duration overlay).
   Custom: Hours / Days / Weeks set customUnit; Confirm with a valid number sets inviteDur = custom; an invalid number shows the
   error state ("Enter a whole number from 1 to 99"); Cancel → close.
4. Generate Guest QR Code → new invitation first in "Active invitations" (newest first), 26 Guest QR overlay for it; the duration
   selector returns to 24 Hours. Done / × → close. No Share Invitation anywhere.
5. Revoke on an active invitation → 27 Revoke overlay; Revoke → that invitation moves to "Revoked", toast "Guest access revoked".
   Expired invitations have no Revoke button.
6. Guest whose invitation is revoked / expires (E key = expire): with no own home → 28 Guest Access Ended (reason revoked|expired),
   buttons Scan a New Invitation → 10 Join as Guest, Set Up Your Home → 06 Set Up Your Home, Log Out → log-out confirmation (Batch 5).
   With an own home → straight back to the primary home: visiting=false, home ← primaryHome, role ← own role, room ← loc_<account>,
   toast "Guest visit expired · back to your home" (or the Emergency Mode of the primary home if it is on fire).
7. Overlays 23/25/26/27: full-screen dim (blocks the screen behind), Close when clicking outside OFF; toasts as in Batch 3.

## Batch 4 — decisions approved before the build (v4.0)
Screen numbers (final): 00 Device Home · 01 Splash · 02 Welcome · 03 Create Account · 04 Log In · 05 Reset Password ·
06 Set Up Your Home · 07 Create Home · 08 Home Ready · 09 Join Existing Home · 10 Join as Guest · 11 Guest Joined ·
13 Dashboard · 14 Sensor Status · 15 View Floor Plan · 16 Select My Location · 17 Notifications · 18 Fire Alert ·
19 Emergency Mode · 20 Evacuation Route · 21 Call Civil Defense · 22 Members & Permissions · 23 Remove Member ·
24 Guest Access · 25 Custom Duration · 26 Guest QR Invitation · 27 Revoke Invitation · 28 Guest Access Ended.
8.  Tab Bar: owner "Members" tab variant (role=owner, tab=members) added to the existing Batch 2 Tab Bar sets; Members tab → 22.
9.  Members: memberSet = 4 flags in the order Rolan, Hanan, Haneen, Mashael (1 = still a member), default "1111".
    Removing X clears X's flag (one conditional per current value), so removals are sequential and a removed member never
    comes back; counts, order and avatar colours come from Claude's own render of that set. The Home Owner row has no remove.
    Remove confirmed → rmTarget = "done" (toast state of 23), then close after 2.5 s; loc_<removed account> ← none.
10. Custom Duration: the number is a simulated value 2 (Figma Present has no numeric input — the prototype does not claim one).
    Hours / Days / Weeks set customState; Confirm → inviteDur = c2h | c2d | c2w and closes. customState = error shows
    "Enter a whole number from 1 to 99" with Confirm disabled (no action); it is a review state only.
11. Generate: newInvite ← inviteDur, newStatus ← active, qrInvite ← s<dur> (sample home, Guest 3) or n<dur> (new home, Guest 1),
    open 26; inviteDur ← 24h afterwards. Newest first is already in every list variant. The QR code, guest number, duration and
    expiry shown in 26 belong to that same simulated invitation.
12. Revoke: Guest 1 → guest1Status ← revoked; new invitation → newStatus ← revoked (revokeTarget guest1 | guest3, then done = toast).
    Counts and groups (Active · Expired · Revoked) come from the list variant.
13. Empty list (new home, inviteHome = new, newInvite = none): "No guest invitations yet" / "لا توجد دعوات ضيوف حتى الآن";
    Generate stays available.
14. Guest session end (expired, revoked or ended by the guest): with a primary home → account unchanged, visiting ← false,
    home ← primaryHome, role ← primaryRole (owner OR member — never assumed), room ← loc_<account>, language unchanged;
    if that home is on fire (isFire) → 19 Emergency Mode, else 13 Dashboard with the toast. Without a primary home →
    guestEndReason ← revoked | expired and 28 Guest Access Ended.

## Final Polish checklist
- Batch 4 · Invitation List (EN): 18 active "Guest 1 / Guest 3 · 24 hours" rows are tight (name fits on one line in Figma,
  so the row hugs its text with ~0 px vertical padding). Fix in the final polish: minimum row height 59 px with 6 px top and
  bottom padding; EN variants only, in place, same IDs.
- Batch 2 · Select My Location (EN): long room names (Guest Reception Room, Family Living Room) — ✓ icon at the right edge
  of the confirm button (2 EN variants).
- Arabic font: switch Noto Sans Arabic → IBM Plex Sans Arabic at the final review.

## Batch 5 — Settings (Option A approved: 29 Settings · 30 Language · 31 Log Out; final scope 62 main frames)
The 6 code-only screens (Profile, Account Password, Home Management, Home Password, Notification Preferences, About) are NOT
part of the prototype: no frames, no entry points. No Warning Alerts anywhere.
1. Settings tab (role=owner|member|guest, tab=settings) in every Tab Bar → 29 Settings; the state follows `role`.
   Owner: Language · Manage Guest Access → 24 Guest Access · Log Out. Member: Language · Log Out. Guest: visit card
   (remaining time, until) + End Guest Visit · Language · Log Out. Manage Guest Access never appears for Member / Guest.
2. Language: row → 30 Language overlay (current language marked, LTR/RTL labels). Picking the other language sets
   lang ← en|ar and opens the same screen in the other language's frame (29 AR ↔ 29 EN); every later navigation stays in that
   language's frames, and every shared entry point (App Icon, notification, log in, guest return, emergency) chooses the
   EN or AR frame by `lang`. Cancel closes the overlay.
3. Log Out: row → 31 Log Out overlay (confirmation). Cancel → close. Log Out → loggedIn ← false → 04 Log In (known device).
   account, home, primaryHome, role, loc_<account>, lang are kept, so the next log in of that account restores its home and
   location; nothing stays signed in.
4. End Guest Visit (voluntary, Claude endVisit):
   - with a primary home: visiting ← false, home ← primaryHome, role ← primaryRole, room ← loc_<account>, lang unchanged;
     isFire of the primary home → 19 Emergency Mode, else 13 Dashboard; toast "Guest visit ended" / "انتهت الزيارة".
   - without a primary home: visiting ← false, home ← none → 06 Set Up Your Home with the same toast "Guest visit ended".
     It is NOT shown as expired or revoked (28 Guest Access Ended is only for expiry / revocation).
5. Language persistence: `lang` is never reset by navigation, X (app closed → 00 Device Home), reopening (App Icon),
   Log Out / Log In, guest join / end, or emergencies; each of those opens the EN or AR frame chosen by `lang`.
6. Log Out keeps account data: loggedIn ← false only; account, home, primaryHome, role, primaryRole, loc_<account>, lang
   unchanged → the next Log In of that account opens its home with its own location (Claude loginTarget: fire first).
7. End Guest Visit / expiry / revocation never copy the visited home's fire state: after return, isFire / scenario / homeStatus
   are those of the primary home (simulation keeps one scenario per home; visiting a home on fire does not set the primary home on fire).
8. Expired / revoked (28 Guest Access Ended, guestEndReason) and voluntary end (06 Set Up Your Home + toast) stay separate.

## Batch 6 plan — presentation starting points and simulation shortcuts
Flow starting points (Present → Flows), one per Claude canvas flow, EN and AR where Claude has both:
- Flow 01 · Main demo (EN) / Flow 01 AR → 00 Device Home (first-time device) → Splash → Welcome → Create Account → …
- Flow 02 · Returning user (app closed, signed in) → 00 Device Home (App Icon → 13 Dashboard).
- Flow 03 · Emergency-First (fire active, app closed) → 00 Device Home with the fire notification → 19 Emergency Mode.
- Flow 03b · Emergency-First with unknown location → same start, room = none (chips first).
- Flow 04 · No Route Available → 19 Emergency Mode, hallway fire (fireHall), room ≠ lounge.
- Flow 05 · Log In (existing owner) → 04 Log In.
- Flow 06 · Join Existing Home (member) → 06 Set Up Your Home → 09 Join Existing Home.
- Flow 07 · Join as Guest → Guest Access Ended → 10 Join as Guest → 11 Guest Joined → … → E → 28 Guest Access Ended.
Simulation keyboard shortcuts (Figma "Key/Gamepad" triggers on every app frame, EN and AR; Arabic keyboard keys ب ا ى ء ث ي too):
- F = kitchen fire (scenario fire, isFire true) → after 0.9 s 18 Fire Alert · H = hallway fire (fireHall) → 18 Fire Alert
- N = fire ended (scenario normal, recovered true → Dashboard "Fire Alert Ended")
- X = close the app → 00 Device Home (signed-in state kept)
- E = guest access expires (visiting guest → 28 or primary home; owner → active invitations expire)
- D = connection lost / restored (offline ↔ online)

## Batch 6 v6.0 — implementation notes (prepared, not yet run in Figma)
- 24 variables added as approved; 9 launchers in "Presentation · Flow Launchers" each set all 72 variables (flowId = flow code).
- Fire Alert opens at once (no 0.9 s wait: Figma has no wait action without a helper frame); faPending marks an open alert.
- Pre-login Language buttons (02/03/04) switch directly to the same screen in the other language; dialog 30 is used from Settings
  (to confirm — one extra variable would allow the dialog everywhere).
- QR scan line: new part "MSE / Part / Scan Line" (copy of the existing line) inside the scanner of Join as Guest · ready; static line hidden.
- Toasts without a designed state/frame are not shown (Guest visit ended/expired, Location confirmed/updated, Joined …).
