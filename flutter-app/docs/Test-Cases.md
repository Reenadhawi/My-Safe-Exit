# My Safe Exit — Flutter Test Cases (Preliminary Implementation)

## Status summary

| Version | Where run | Result |
|---|---|---|
| Before v7 | macOS, VS Code + Flutter | 25/25 automated tests passed |
| v7.1 | macOS, VS Code + Flutter | 54/54 automated tests passed |

Static code analysis: No issues found.

The v7.1 automated test suite includes 25 original
tests and 29 additional responsive layout tests.

All tests were executed successfully within the
scope of the preliminary implementation.

Run: `cd flutter-app && flutter pub get && flutter test`

| Test case ID | Function | Test objective | Preconditions | Test steps | Expected result | Actual result | Status | Test file |
|---|---|---|---|---|---|---|---|---|
| TC-U01 | F4 Emergency route | No saved room gives Location Unknown | Kitchen fire, no room | planDemoRoute(fireKitchen, null) | state = unknown, no route points | Passed in v7.1 | Passed | `test/route_planner_test.dart` |
| TC-U02 | F4 Emergency route | Kitchen fire route from Bedroom 2 | — | planDemoRoute(fireKitchen, bed2) | Exit 1; steps Bedroom 2 → Hallway; ends at Exit 1 door | Passed in v7.1 | Passed | `test/route_planner_test.dart` |
| TC-U03 | F4 Emergency route | Kitchen fire route from Family Living Room | — | planDemoRoute(fireKitchen, lounge) | Exit 2 | Passed in v7.1 | Passed | `test/route_planner_test.dart` |
| TC-U04 | F4 No Route Available | Hallway fire has no route except from the lounge | — | planDemoRoute(fireHallway, each room) | lounge → Exit 2; all others state = none and nothing drawn | Passed in v7.1 | Passed | `test/route_planner_test.dart` |
| TC-U05 | F4 Route display | Every route starts at the selected room | — | All scenarios × rooms | First point = room anchor, ≥ 2 points | Passed in v7.1 | Passed | `test/route_planner_test.dart` |
| TC-U06 | F1 Normal status | Mock sensors in Normal state | — | simulatedSensors(normal) | 7 sensors, all normal | Passed in v7.1 | Passed | `test/route_planner_test.dart` |
| TC-U07 | F1/F3 Fire status | Kitchen fire raises kitchen sensors | — | simulatedSensors(fireKitchen) | HD-01, GD-01 high; hazard = Kitchen | Passed in v7.1 | Passed | `test/route_planner_test.dart` |
| TC-U08 | F1/F3 Fire status | Hallway fire raises SD-03 | — | simulatedSensors(fireHallway) | SD-03 high; hazard = Hallway | Passed in v7.1 | Passed | `test/route_planner_test.dart` |
| TC-S01 | F1/F5 State | Defaults | Empty storage | Create AppState | English, Normal, no room | Passed in v7.1 | Passed | `test/app_state_test.dart` |
| TC-S02 | F2 Location persistence | Selected room is saved and restored | Empty storage | selectRoom(bed2); recreate state | Stored 'bed2'; restored Bedroom 2 | Passed in v7.1 | Passed | `test/app_state_test.dart` |
| TC-S03 | F2 Location change | Changing location replaces the room | Room bed2 | selectRoom(lounge); recreate | Restored Family Living Room | Passed in v7.1 | Passed | `test/app_state_test.dart` |
| TC-S04 | F3 Fire alert activation | Trigger updates status, time, listeners, storage | Normal | triggerFire(fireKitchen) | isFire, hazard Kitchen, start time set, listeners notified, persisted | Passed in v7.1 | Passed | `test/app_state_test.dart` |
| TC-S05 | F4 Uses last location | Route follows saved room; Unknown after clearing | Room bed1 | triggerFire; clearLocation | Route from Bedroom 1, then unknown | Passed in v7.1 | Passed | `test/app_state_test.dart` |
| TC-S06 | F4 End simulation | Ending returns to Normal and is saved | Hallway fire | endSimulation() | Normal, no start time, persisted | Passed in v7.1 | Passed | `test/app_state_test.dart` |
| TC-S07 | F5 Language persistence | Language saved, kept after log out, restored | English | toggleLanguage; signOut; recreate | Arabic restored | Passed in v7.1 | Passed | `test/app_state_test.dart` |
| TC-S08 | Robustness | Invalid stored values fall back | Bad values stored | Create AppState | Normal, no room | Passed in v7.1 | Passed | `test/app_state_test.dart` |
| TC-W01 | F1 Normal home status | Dashboard shows Normal with demo labels | Signed in, home set, Normal | Open app | Status 'Normal', 'No Active Fire Alert', DEMO and Mock data notice | Passed in v7.1 | Passed | `test/widget_test.dart` |
| TC-W02 | F1/F3 Fire alert | Simulated fire updates UI and opens Fire Alert | Dashboard | Demo controls → Simulate fire risk · Kitchen → Open Evacuation Route | Fire Alert shows 'Kitchen · HD-01, GD-01'; Emergency Mode opens | Passed in v7.1 | Passed | `test/widget_test.dart` |
| TC-W03 | F2 Room selection | Select room, saved, kept across navigation | Dashboard | Select Location → Bedroom 2 → Set as My Location → Settings → Back | Dashboard shows Bedroom 2; stored 'bed2' | Passed in v7.1 | Passed | `test/widget_test.dart` |
| TC-W04 | F4 Emergency navigation / route display | App opened during fire goes straight to Emergency Mode | Fire (Kitchen), room bed2 | Open app | Emergency Mode, no dashboard, Bedroom 2, route to Exit 1, 'not validated' label | Passed in v7.1 | Passed | `test/widget_test.dart` |
| TC-W05 | F4 Location Unknown | Unknown state without room | Fire, no room | Open app | Location Unknown card, no route | Passed in v7.1 | Passed | `test/widget_test.dart` |
| TC-W06 | F4 No Route Available | No route state | Hallway fire, room bed1 | Open app | No Route Available card, no route | Passed in v7.1 | Passed | `test/widget_test.dart` |
| TC-W07 | F2/F4 Location change during simulation | Route updates after changing room | Hallway fire, bed1 | Change Location → Family Living Room → Set | Route to Exit 2; stored 'lounge' | Passed in v7.1 | Passed | `test/widget_test.dart` |
| TC-W08 | F4 End simulation / return | End Simulation returns to normal dashboard | Fire, bed2 | Tap End Simulation | Dashboard, status Normal, stored 'normal' | Passed in v7.1 | Passed | `test/widget_test.dart` |
| TC-W09 | F5 Arabic/English, RTL/LTR, persistence | Switch language, layout direction, persistence | English | Tap العربية → open Select Location → back → reopen app → tap English | RTL + Arabic text, kept across navigation and reopen; LTR + English after switching back | Passed in v7.1 | Passed | `test/widget_test.dart` |

## Responsive Layout Tests (Verified in v7.1) (`test/responsive_layout_test.dart`)

| Test case ID | Function | Test objective | Preconditions | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|---|
| TC-R01 (24 cases) | Mobile layout, F1/F4/F5 | No overflow at 360, 390 and 430 px, in English and Arabic | Dashboard (normal); Emergency route; No Route Available; Location Unknown | Open the app at each width and language; scroll through the whole screen | No layout exception; no desktop frame on phone widths | 24/24 passed | Passed |
| TC-R02 | F2 Location Selection, mobile | Change Location screen fits 360 px in Arabic during a fire | Arabic, kitchen fire, Bedroom 2 | Change Location; scroll | No overflow; Set as My Location visible | Passed in v7.1 | Passed |
| TC-R03 | Desktop frame | Desktop browser shows a centred 430 px frame | 1280 px window | Open the app | Frame present; content width 430; centred | Passed in v7.1 | Passed |
| TC-R04 | Mobile full width | Phone uses the full width | 390 px | Open the app | Content width 390 | Passed in v7.1 | Passed |
| TC-R05 | Warning Area removed | The legend has no Warning Area | Kitchen fire, Bedroom 2 | Open Emergency Mode | No "Warning Area"; Route, Selected Location and Hazard Area remain | Passed in v7.1 | Passed |
| TC-R06 | Floor plan unchanged | Room geometry, doors, exits and names are unchanged | — | Compare with the original coordinates | All values equal the original plan | Passed in v7.1 | Passed |

## Coverage of the required cases

| Required case | Test cases |
|---|---|
| Normal home status | TC-U06, TC-S01, TC-W01 |
| Simulated fire-risk status | TC-U07, TC-U08, TC-W02 |
| Room selection | TC-W03 |
| Location persistence | TC-S02, TC-W03 |
| Location changes | TC-S03, TC-W07 |
| Fire alert activation | TC-S04, TC-W02 |
| Emergency navigation | TC-W02, TC-W04 |
| Demonstration route display | TC-U02, TC-U03, TC-U05, TC-W04 |
| Location Unknown | TC-U01, TC-S05, TC-W05 |
| No Route Available | TC-U04, TC-W06 |
| Ending the emergency simulation | TC-S06, TC-W08 |
| Returning to the normal dashboard | TC-W08 |
| Arabic and English switching | TC-W09 |
| RTL and LTR layouts | TC-W09 |
| Language persistence | TC-S07, TC-W09 |

## Additional Manual Checks in Chrome

| ID | Steps | Expected | Status |
|---|---|---|---|
| TC-M01 | `flutter run -d chrome`, simulate Kitchen fire, reload the tab | App reopens in Emergency Mode | Not Executed |
| TC-M02 | Switch to Arabic, reload the tab | Arabic, RTL restored | Passed |
| TC-M03 | Compare the floor plan with the prototype's floor plan | Same rooms, doors, exits, sensors; no orange warning area | Not Executed |
| TC-M04 | In Chrome DevTools device mode, check 360 / 390 / 430 px and a wide desktop window | Full width on phones; centred 430 px frame on desktop | Not Executed |

## Manual Functional Testing (v7.1)

| Test Case ID | Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-01 | Normal Home Status | Display normal home status | As expected | Passed |
| TC-02 | Location Selection | Allow room selection | As expected | Passed |
| TC-03 | Location Persistence | Restore selected location | As expected | Passed |
| TC-04 | Simulated Fire Alert | Display simulated fire alert | As expected | Passed |
| TC-05 | Evacuation Route Display | Display predefined demonstration route | As expected | Passed |
| TC-06 | Route Update | Update route after location change | As expected | Passed |
| TC-07 | No Route Available | Display warning without a route | As expected | Passed |
| TC-08 | End Simulation | Return to normal dashboard | As expected | Passed |
| TC-09 | Language Switching | Switch between Arabic and English | As expected | Passed |
| TC-10 | Language Persistence | Restore selected language | As expected | Passed |

All 10 manual functional test cases passed.

Testing was conducted using simulated sensor data
and predefined demonstration routes.

These results do not establish the reliability of
the system for real-world fire detection or evacuation.
Further integration and validation are planned for
Senior Project 2.
