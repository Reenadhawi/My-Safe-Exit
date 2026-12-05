MSE Builder — My Safe Exit · Batch 2 v2.3
Plugin ID: mse-builder-dev-2026-b2-v23 · no network access · works only in file 3mBBe4ypBor3526W3hEiIU

Builds Batch 2 (5 main frames per language = 10):
  13 Dashboard · 14 Sensor Status · 15 View Floor Plan · 16 Select My Location · 17 Notifications
- 132 screen states (from the final Claude design) in 10 component sets, bound to variables:
  role, homeStatus (normal / recovered / recoveredDismissed / offline / fire / fireHall), smokeGroup (open/closed), notifList (default/allRead/cleared).
- 18 shared part sets (132 variants): Tab Bar (role × tab, bound to role), Bell & Notifications Count (bound to unread),
  Location Value / Route Value / Location Card / Last Selected (bound to room), Room List / Confirm Label (bound to pendingRoom).
- Floor plans are instances of the approved Batch 0 component "MSE / Floor Plan" (view / select), not redrawn.
- Approved changes: "Warning Area" removed from the legend; offline route card grey "Route Unavailable — Connection Lost";
  offline sensors keep "Last Recorded Reading · Status Unknown · Last update".
- New variables: homeStatus, notifList, smokeGroup, unread, loc_reena (bed2) and loc_* for the other demo accounts (none).
- Refreshes EN/AR "08 Home Ready" in place (same ids) with the spacing fix.
- Batch 1, Batch 0, test pages and temporary data are not changed. Items are found by name and shared tags: no duplicates;
  run again after an error to complete only what is missing.

v2.3 — Select My Location fix only (approved). Run it in the same file after v2.2:
- Rebuilds IN PLACE (same node ids, same instance links in EN/AR "16 Select My Location") only:
  the 12 "Select My Location" states (EN/AR × 6), and the 32 variants of the parts "Last Selected" and "Confirm Label".
- Confirm Label is now the whole confirm button, bound to pendingRoom (7 rooms + none). It replaces the button only;
  the room labels inside the floor plan stay as in Claude (the extra "Bedroom 2" text over the plan is gone).
- pendingRoom = none: grey, disabled-looking button with Claude's own text "Select Location" / "حدد موقعك", no room name.
  (Making it non-clickable is part of Batch 6 wiring.)
- Last Selected uses the full free width of its row, so "No location selected yet" / "لم يتم تحديد موقع بعد" stays on one line.
- room (confirmed) and pendingRoom (being chosen) stay separate variables. No other screen, state or part is changed.
  The part sets section may re-space vertically because Confirm Label variants are now button-sized (positions only).

Mac · Figma Desktop:
1. Unzip, open "My Safe Exit — Final Graduation Prototype".
2. Plugins > Development > Import plugin from manifest… > manifest.json in this folder.
3. Run "MSE Builder — My Safe Exit · Batch 2 v2.3" > "Check (read-only)" > "Build Batch 2".
4. The log should show "Select My Location fix v2.3: 44 / 44 variants up to date" and end with "Batch 2 complete."
   Copy the whole log and send it back. Running it again changes nothing.
