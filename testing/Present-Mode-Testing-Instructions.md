# Batch 6 v6.2 — Present testing checklist (after Build)

**Priority checks for the fixes (EN and AR):**

| # | Check | EN | AR |
|---|---|---|---|
| P1 | Flow 02: App Icon → **Dashboard** (not Guest Access Ended) | ☐ | ☐ |
| P2 | Flow 03 / 03b: App Icon **and** fire notification → **Emergency Mode**; 03b shows the room chips (unknown location) | ☐ | ☐ |
| P3 | Flow 05: Log In (tap a field, Log In) → Set Up with **Continue to My Home / Join as a Temporary Guest** → Continue → Dashboard as Owner, Bedroom 2 | ☐ | ☐ |
| P4 | Flow 05: press F first, then Log In → Emergency Mode | ☐ | ☐ |
| P5 | Flow 06: Join Home → **member Dashboard** (no Members tab), location unknown; Log Out → Log In → Continue → member Dashboard again | ☐ | ☐ |
| P6 | Flow 04: **Confirm** responds, stays on Emergency Mode; with D (offline) no route is shown | ☐ | ☐ |
| P7 | Floor Plan: confirm Bedroom 1, then Family Living Room → **one** outline and marker, no Bedroom 2 outline | ☐ | ☐ |
| P8 | Dashboard: F → fire · H → hallway · N → Fire Alert Ended · D → Connection Lost · D → back. Sensor Status / Floor Plan / Notifications match | ☐ | ☐ |
| P9 | Flow 07: after joining, the home is **Normal** (no Hallway Fire); E → Guest visit expired; End Guest Visit → Set Up | ☐ | ☐ |
| P10 | Flow 05 → Set Up → Join as a Temporary Guest → scan → Al Safa as guest → End Guest Visit → own Dashboard as Owner (own home's state) | ☐ | ☐ |
| P11 | Dashboard cards (Owner / Member / Guest, normal): all cards visible when scrolling; tab bar fixed | ☐ | ☐ |

---

## Full checklist

Do this only after the Build log ends with "Batch 6 complete."

**Starting a test**
1. Open Present.
2. Choose a flow from the Flows list (all 9 are in "Presentation · Flow Launchers").
3. Press **Start in English** or **ابدأ بالعربية**.
4. Click once inside the prototype before you use a key.

**Restarting**
- Always restart from a launcher. Each launcher resets all 72 variables.

**Marks**
- ★ = an item that depends on Figma Present behaviour that the plugin API cannot confirm. Please note the result exactly.

## A. Keys (most important)

| # | Check | EN keyboard | Arabic keyboard (ب ا ى ء ث ي) |
|---|---|---|---|
| A1 ★ | F on Dashboard → Fire Alert opens (smart animate); Device Home: the fire notification appears | ☐ | ☐ |
| A2 ★ | H → hallway fire alert | ☐ | ☐ |
| A3 ★ | N → Dashboard "Fire Alert Ended" (from Fire Alert, Emergency Mode and the Call dialog) | ☐ | ☐ |
| A4 ★ | X → phone (Device Home), from a screen and from an open dialog | ☐ | ☐ |
| A5 ★ | E → as guest: Guest Access Ended (no own home) / own Dashboard (own home) | ☐ | ☐ |
| A6 ★ | D → Connection Lost; D again → restored. During a fire: route replaced by "Route Unavailable — Connection Lost" | ☐ | ☐ |
| A7 ★ | A key pressed while a dialog is open runs once, not twice | ☐ | ☐ |

The keys are stored as physical key codes (F 70, H 72, N 78, X 88, E 69, D 68). On the Arabic layout these are the same physical keys. If a key does not react on the Arabic layout, note it: Figma cannot store a character trigger.

## B. Flows (EN and AR)

| # | Flow | Expected | EN | AR |
|---|---|---|---|---|
| B1 | 01 Main demo | App Icon → Splash → after 1.8 s Welcome → Get Started → Create Account (tap Create Account: required; tap a field: filled) → Set Up → Create a Home → Create Home → Home Ready → Dashboard | ☐ | ☐ |
| B2 | 01 continued | Settings → Manage Guest Access → chips → Custom (Hours/Days/Weeks, Confirm) → Generate → QR shows the same invitation → Done → Revoke → toast closes (≈2.5 s) | ☐ | ☐ |
| B3 | 02 Returning | App Icon → Dashboard; My Current Location → chip → Confirm → saved; Recommended Route → Evacuation Route → Back | ☐ | ☐ |
| B4 | 03 Emergency-First | Fire notification or App Icon → **Emergency Mode** (never Dashboard first); Home → Dashboard (fire); red bar / Open Route → Emergency Mode | ☐ | ☐ |
| B5 | 03b Location unknown | Emergency Mode shows the room chips first; a chip sets the room and the route | ☐ | ☐ |
| B6 | 04 No Route | Hallway fire, Bedroom 1: "No Route Available" | ☐ | ☐ |
| B7 | 05 Log In | Log In (tap field → filled) → Set Up · Continue to My Home → Dashboard; press F before logging in → Log In opens Emergency Mode | ☐ | ☐ |
| B8 | 06 Join Home | Join Existing Home → member Dashboard: no Members tab, no Manage Guest Access | ☐ | ☐ |
| B9 | 07 Guest | Join as Guest → Scan → Guest Joined → Continue → guest Dashboard (no Sensors) → E → Guest Access Ended (expired) → Scan a New Invitation → … → Settings → End Guest Visit → Set Up Your Home (not "expired") | ☐ | ☐ |

## C. Overlays, toasts and animations

| # | Check | EN | AR |
|---|---|---|---|
| C1 ★ | Dialogs 21, 23, 25, 26, 27, 30, 31 cover the whole screen; clicking the dim area does not close them | ☐ | ☐ |
| C2 ★ | Call Civil Defense → Simulate Call 998 → "no real call" toast → closes by itself after ≈2.5 s (a click on it also closes) | ☐ | ☐ |
| C3 ★ | Remove member and Revoke: the toast closes by itself after ≈2.5 s (a click also closes) | ☐ | ☐ |
| C4 ★ | Alert Dot blinks (0.6 s), Alert Icon pulses (0.9 s), plan hazard pulses (1 s) — continuously | ☐ | ☐ |
| C5 ★ | Join as Guest: the green scan line moves up and down in the scanner (1 s each way); Back and Scan Invitation still work | ☐ | ☐ |
| C6 | Emergency Mode and Evacuation Route scroll with a fixed header; Dashboard / Sensor Status content scrolls above the tab bar | ☐ | ☐ |
| C7 | Screen changes fade (≈260 ms), dialogs fade in (≈360 ms) | ☐ | ☐ |

## D. Rules

| # | Check | ✓ |
|---|---|---|
| D1 | Language: Settings → Language → other language → same screen in that language. It stays after X / App Icon, Log Out / Log In, guest join / end, emergencies | ☐ |
| D2 | Welcome / Create Account / Log In: the Language button switches directly to the same screen in the other language | ☐ |
| D3 | Owner: Members tab and Manage Guest Access. Member: neither. Guest: no Sensors tab, no sensor tiles | ☐ |
| D4 | Members → Remove Hanan → Remove → she disappears from the list. A removed member cannot get the home back by logging in (tested in simulation; no launcher signs in as a member) | ☐ |
| D5 | Log Out → Log In opens the same account with its home and saved location | ☐ |
| D6 | During a fire with D (offline): no route is shown as current or safe anywhere | ☐ |
| D7 | No real call, no phone link anywhere | ☐ |
