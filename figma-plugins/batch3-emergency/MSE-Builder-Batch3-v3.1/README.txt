MSE Builder — My Safe Exit · Batch 3 v3.1  (Fire Alert & Emergency Mode)
Plugin ID: mse-builder-dev-2026-b3-v31 · no network access · works only in file 3mBBe4ypBor3526W3hEiIU
Academic simulation only: fire scenarios, routes and the 998 call are predefined demo behaviour, not a certified evacuation system.

Builds 4 main frames per language = 8, in the new section "Batch 3 · Fire Alert & Emergency":
  18 Fire Alert · 19 Emergency Mode · 20 Evacuation Route · 21 Call Civil Defense (overlay)
- 14 screen states in 8 sets (Components · Screen States · Batch 3):
  Fire Alert status=fire|fireHall (bound to scenario) · Emergency Mode status=fire|fireHall (bound to scenario) ·
  Evacuation Route view=default · Call Civil Defense state=confirm|simulated.
- 66 shared part variants in 12 sets (Components · Parts · Batch 3):
  Alert Dot phase 1/2 · Alert Icon phase 1/2 (pulse, wired in Batch 6) · Emergency Header · Route Header status ×4 (bound to homeStatus) ·
  Emergency Route scenario ×2 × room ×8 (bound to scenario + room) · Evacuation Route Body room ×8 (bound to room).
- Reuses, never copies: Batch 0 "MSE / Floor Plan" (view=route: hazard, route line hidden when offline, my location),
  Batch 2 "Location Card", and the existing variables scenario, room, offline, online, homeStatus. No new variables.
- Approved changes: no "Warning Area" (legend item removed, Batch 0 plan has no orange tint); while offline the route card is
  replaced by the grey card "Route Unavailable — Connection Lost" (visible ← offline) and the route line is hidden;
  the "Connection Lost — Updated readings are unavailable · Last update" note shows only while offline.
- 19 and 20: frame 390×844 with vertical scrolling and a fixed header (header part is the top child, fixed when scrolling).
  19 has no Back button (Home only). 21 is a full-screen overlay frame (dimmed background blocks the screen behind it).
- Batch 0, 1, 2, test pages and temporary data are not changed. Items are found by name and shared tags: no duplicates;
  after an error, run again — only what is missing is built.

v3.1 — fixes only the 2 approved bugs, in place (same node ids, same instance links, no new nodes outside these items):
- Bug 1 (scrolling): the 4 Emergency Mode states and 2 Evacuation Route states now grow with their content
  (section and content area follow the content instead of filling 844 px). The 390×844 frames keep vertical scrolling and
  the fixed header, so Confirm / Change Location and everything below the fold can be reached.
- Bug 2 (connection lost): the 14 Evacuation Route Body variants with a room (7 rooms × EN/AR) are rebuilt in place; the grey
  card now shows its icon and text "Route Unavailable — Connection Lost" / "المسار غير متاح — فقد الاتصال". Exit number and
  route line stay hidden while offline. The 2 "room=none" variants and everything else are not touched.
- Fixed items are tagged in shared plugin data (b3content = v3.1): running v3.1 again changes nothing.

Mac · Figma Desktop:
1. Unzip, open "My Safe Exit — Final Graduation Prototype".
2. Plugins > Development > Import plugin from manifest… > manifest.json in this folder.
3. Run "MSE Builder — My Safe Exit · Batch 3 v3.1" > "Check (read-only)" > "Build Batch 3".
4. The log should show "Batch 3 fix v3.1: 20 / 20 items up to date" and end with "Batch 3 complete." Send the whole log.
