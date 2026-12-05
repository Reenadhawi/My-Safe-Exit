# MSE Builder — Batch 6 · v6.0 · Local test report

Plugin `mse-builder-dev-2026-b6-v60` · file `3mBBe4ypBor3526W3hEiIU` · page "Final Graduation Prototype" · source: Claude prototype 1796181444-dd0d and `batch6-requirements.md`.
Nothing was run or changed in Figma. To make the mock match the real file, I ran **read-only** queries on it (structure, layer names, text styles, variable values). Nothing was written.

## 1. Test environment

- **Strict mock of the Figma Plugin API** (`test/mock6.js`). It is built from the data of the approved builders (Batch 1 v1.2, 2 v2.3, 3 v3.1, 4 v4.1, 5 v5.0): 16 sections, 62 frames, 90 component sets, 600 variants, 33,694 layers and the real 48 variables with their current values.
  It rejects:
  - variables created without the collection node, and duplicate names;
  - non-shared plugin data;
  - unknown reaction, trigger or action fields;
  - unknown destinations;
  - wrong variable types;
  - nested conditionals;
  - expressions that do not take exactly 2 arguments;
  - after-delay values outside 0–10 s;
  - malformed transitions.
- **Checked against the real file (read-only).** Every component set's button and input layer names, variant by variant, gave identical hashes in Figma and in the mock: **90 / 90 sets** and **10 / 10 plain Batch 1 frames**. This includes 'Fire Notification' and the two parts whose whole component is the button (Bell, Confirm Label). The 7 text styles used by the launchers exist in the file.
- **Present simulator** (`test/sim6.js`). It runs the stored reactions:
  - variant choice from bound variables, with the last valid variant kept when a value is not an option, as Figma does;
  - visibility bindings;
  - Navigate, Overlay, Swap, Close and Back;
  - Change to (interactive components);
  - conditionals and set-variable actions;
  - key triggers and after-delay triggers.
  It runs every scenario in 3 modes: (a) all actions of a reaction run; (b) actions stop at the first navigation; (c) Figma refuses "set variable to a variable", so the plugin falls back to one condition per value.

## 2. Results

| Test | Result |
|---|---|
| Check before Build | passed: 62/62 frames · all component counts unchanged · 1,870 targets resolved, **0 missing** · 1,904 planned reactions, **0 invalid** |
| Build | **Batch 6 complete.** 24 variables created (72 / 72) · 9 launchers · Scan Line part + 2 instances · 1,888 targets (1,922 reactions) · 9 flow starting points |
| Build again (idempotency) | 0 written, 1,888 already up to date · no new variables, launchers, sections, scan parts or flows |
| Check after Build | "Check passed: Batch 6 is complete and up to date." 1,888 / 1,888 up to date |
| Partial failure: reaction write #700 / #900 fails | run 1: 1 error, all other layers written → run 2 writes only the 1 missing layer → complete |
| Partial failure: Scan Line component creation fails | run 1: partial part removed, 2 loop targets pending → run 2 completes |
| Partial failure: launcher text fails | run 1: partial launcher frame removed → run 2 rebuilds only that launcher → complete |
| Figma refuses "set variable to a variable" | detected by the pre-wiring probe; one condition per value is used instead · all 476 Present checks still pass (largest reaction 217 instead of 105 actions) |
| Existing non-Batch-6 interaction on a layer | kept first, unchanged, through Build and rebuild (no duplication) |
| Batch 6 interaction edited by hand | reported as a WARNING and left untouched |
| Wrong file / file key unreadable | STOP, nothing changed (0 variables, 0 reactions, 0 sections) |
| Duplicates after every scenario | 1 launcher section · 9 launcher frames · 1 Scan Line set · 2 Scan Line instances · 72 variables · 0 duplicate key triggers · 9 flows |
| Batches 0–5 unchanged | hash of id, type, name and parent of all 33,694 earlier layers identical after every scenario (only additions: the scan-line instance inside 2 variants, and the hidden static line) |

## 3. Static validation of every reaction (inside the plugin, before writing)

- Every destination exists and is either a top-level frame in a section, or, for Change to, a variant of the same set.
- Every variable exists and its value type matches.
- No nested conditionals.
- At most one step of a reaction can navigate, and it is the last step, in every block too. The result is the same whether or not Figma keeps running the actions that follow a navigation.
- No self-navigation, and no two triggers for the same key on one layer.
- Value audit of all literals against the options of the bound variant properties. The only values that are not options:
  - `role = none`, which is only used while the account has no home, when no screen with a role-bound part is shown;
  - `scenario = normal` on the fire-only screens (Batch 3 rule 17).

## 4. Present simulation: 476 checks × 3 modes, all passed (EN and AR)

| Scenario | Covers |
|---|---|
| **Flow 01 (new device), EN and AR** | **Account and home:** App Icon → Splash; after 1.8 s → Welcome; Create Account (empty → required → filled); Set Up; Create Home; Home Ready; Dashboard (owner of the new home, no location).<br>**Guest invitations:** Settings → Manage Guest Access; duration chips; Custom (Hours → 2 Hours); Generate (QR `nc2h`, duration back to 24 h); Done; Revoke (new-home Guest 1) with the toast closing after 2.5 s.<br>**Emergency:** F → Fire Alert (fire stored on the demo home only); Call 998 → simulated toast → closes after 2.5 s; Open Route → Emergency Mode with unknown location; Kitchen chip saves the location.<br>**Connection and fire end:** D → offline during fire (still fire, route line hidden); N → Dashboard "Fire Alert Ended", connection restored; Dismiss.<br>**Language and session:** Language → other language (same screen); X → phone; reopen in that language; Log Out → Log In → same account, home and location, language kept. |
| Flow 02 | Returning owner → Dashboard. Select My Location: chips change only `pendingRoom`, Confirm saves `room` and `loc_reena`. Route (no fire) and Back. Sensors smoke group toggle. Floor Plan → Change Location → Back. |
| Owner tab bar and members | No Alerts tab for the owner. Mark all read / Clear history. Remove Rolan → Cancel; Remove Hanan (`1011`, home, role and location cleared, toast closes); then Mashael (`1010`).<br>**A removed member who logs in gets Set Up Your Home, with no home, role or location.** Rejoining with the home password lists her again. |
| Flow 03 | Fire notification → Emergency Mode. Change Location → Confirm → back to Emergency Mode. Call → Cancel. Home → Dashboard (fire). Reopen during fire → Emergency Mode. H on Emergency Mode → hallway fire alert. N with the app closed → notification gone → Dashboard "Fire Alert Ended". |
| Flow 03b / 04 | Unknown location → room chips first. Hallway fire, Bedroom 1. D → `online = false` (no current route shown) → D restores. |
| Flow 05 | Forgot password → Send → Back to Log In → Log In → owner Dashboard. F while signed out → Log In → **Emergency Mode first**. |
| Flow 06 | Join Existing Home (required → filled) → member Dashboard (unread 0, no Members tab, Alerts tab, no Manage Guest Access, sensors visible). |
| Flow 07 | Join as Guest (animated scan line shown) → Guest Joined → guest Dashboard (no Sensors tab, no sensor link).<br>F → alert (guest unread 1). E → Guest Access Ended (expired; the visited home's fire is not kept; Albogami still on fire). Reopen → still ended.<br>Scan again → joining a home on fire → Emergency Mode. End Guest Visit → Set Up (not shown as expired). Log Out ends the guest session. |
| Owner as guest | **Own home kept:** Reena visits Al Safa (her own home is kept, no location there); a fire in Al Safa does not touch her home. End Guest Visit → her own Dashboard (owner, Bedroom 2, normal).<br>**E while visiting:** E (expiry) → her own Dashboard. Log Out while visiting → own home restored → Log In as owner.<br>**Own home on fire:** if her own home is on fire, ending the visit → Emergency Mode. |
| Invitations (sample home) | 1 Week → Generate `s1w`. The second Revoke is Guest 1 and the first is the new invitation (Guest 3); both revoked; no Revoke left. E for the owner: no visible change. |
| X from an overlay | X closes the dialog and the app. N from the call dialog → Dashboard, dialogs closed. |
| Independence | Flow 02 started after a modified Flow 03 gives byte-for-byte the same 72 values as a fresh Flow 02 (fire, offline, members, language all reset). |
| Structure | All 62 frames have the presentation keys: 6 each, or 5 on Device Home where X has no meaning. |

## 5. Coverage

- 1,792 button and input layers: **1,510 wired**, **282 deliberately inert** (listed with reasons in 02-Interaction-Coverage.md), **0 not covered**.
- EN / AR parity: 117 interaction groups, 0 differences.
- Targets in total: 1,888. That is 1,792 layers, 62 frames (keys and the Splash timer), 6 toast states (3 per language), 12 loop variants (Alert Dot and Alert Icon in EN and AR, Hazard Pulse, Scan Line) and 16 launcher buttons.
