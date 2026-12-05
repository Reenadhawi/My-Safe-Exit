# Flutter Preliminary Implementation — Summary (v7.1)

## Purpose

Figma is the original design prototype and has not been changed. Flutter (`flutter-app/`) is a preliminary programmed implementation of five selected functions for Senior Project 1.

## Sources used

| Source | Used as |
|---|---|
| `My-Safe-Exit-GitHub-v6.6(2).zip` | Original project, kept unchanged apart from the root `README.md` and `.gitignore` |
| `flutter-app-Locally-Tested-Clean.zip` | Flutter base, including the locally corrected TC-W02 and TC-W09 |
| `frontend-prototype/*.dc.html` | Read-only visual reference for colours, radii, shadows and layout |

The Flutter app was not rebuilt from scratch.

## Five implemented functions (unchanged in v7.1)

1. Home Status Monitoring.
2. Location Selection and Persistence.
3. Simulated Fire Alert.
4. Emergency Mode and Simulated Evacuation Route, including:
   - Location Unknown and No Route Available;
   - Change Location and End Simulation;
   - opening straight into Emergency Mode on launch during a simulated fire.
5. Arabic/English switching and persistence.

## v7.1 changes (Flutter only)

| Area | Change |
|---|---|
| Mobile layout | `MobileFrame`: a centred frame of max 430 px on a neutral #E7ECE9 background on desktop, full width on phones. Dialogs and sheets stay inside it. |
| Headers | `MseAppBar`: left-aligned 20 px extra-bold title, 44 px square buttons with a 14 px radius, page colour #FBFCFB. |
| Cards and buttons | 22 px radius cards with a 1 px #E4EBE7 border and soft shadow; 54–58 px buttons with 16–18 px radius; filled input fields. |
| Home status | Green gradient card (#13994D → #0B5A1E) or red (#F04438 → #B42318), radius 26, as in the original dashboard. |
| Emergency Mode | White screen with a red dot in the header, red Fire Risk card, 58 px Call Civil Defense button and green route card border. |
| Fire Alert | Red gradient screen, icon disc, readings panel, 58 px white primary button. |
| Warning Area | Removed: no orange room overlay, no orange sensors (SD-05 kitchen case; SD-01/SD-02 hallway case), no legend item. The unused `cautionRoom` getter was removed. |
| Interface corrections | Improved the Location Unknown state and removed duplicate location information in Emergency Mode. |
| Testing and verification | Completed static code analysis, 54 automated tests and 10 manual functional test cases. |

The following were retained from the original implementation: room geometry, names, doors, exits, sensor positions and IDs, the predefined route table, and core state and persistence logic.

## Files changed in `flutter-app/`

| File | Change |
|---|---|
| `lib/widgets/common.dart` | Rewritten styling; added `MobileFrame`, `MseAppBar`, `HeaderIconButton`, `IconTile` |
| `lib/theme/mse_theme.dart` | Colours and component themes |
| `lib/app.dart` | `builder: MobileFrame` |
| `lib/widgets/floor_plan_view.dart` | Warning Area removed |
| `lib/models/simulation.dart` | Unused `cautionRoom` removed |
| `lib/l10n/strings.dart` | `warningArea` string removed |
| `lib/screens/*.dart` | Headers, padding and styling |
| `lib/screens/emergency_screen.dart` | Improved the Location Unknown interface and removed duplicate location information |
| `README.md`, `docs/Test-Cases.md` | Updated documentation and verification results |

**Added in v7:** `test/responsive_layout_test.dart` (29 documented tests).

**Existing test files:** `test/widget_test.dart`, `test/app_state_test.dart`, `test/route_planner_test.dart`.

**Dependency files:** `pubspec.yaml`, `pubspec.lock`.

## Testing and Verification (v7.1)

### Local verification results

| Verification | Result | Status |
|---|---|---|
| Static code analysis | No issues found | Passed |
| Automated testing | 54/54 tests passed | Passed |
| Manual functional testing | 10/10 test cases passed | Passed |

### Documented automated testing coverage

| Test category | Number of tests |
|---|---:|
| Unit tests | 8 |
| Application state tests | 8 |
| Widget tests | 9 |
| Responsive layout tests | 29 |
| Total | 54 |

### Verification commands

```bash
cd flutter-app
flutter pub get
flutter analyze
flutter test
```

Manual functional testing covered home status,
location selection and persistence, simulated fire
alerts, evacuation route display and updates,
No Route Available, ending the simulation,
and language switching and persistence.

All tests were conducted using simulated sensor
data and predefined demonstration routes.

The results support the preliminary implementation
within the scope of Senior Project 1.

Detailed test cases: `flutter-app/docs/Test-Cases.md`.

## Limitations

- The original fonts (Plus Jakarta Sans, IBM Plex Sans Arabic) are not bundled.
- Hazard and route markers are static.
- The prototype's bottom navigation bar is not reproduced.
- No pixel-by-pixel comparison with Figma screenshots was performed.
- Sensor readings and fire alerts are simulated.
- Evacuation routes are predefined demonstration routes, not calculated using a live routing algorithm.
- Authentication, guest access and permission management are UI previews only.
- The preliminary implementation is not validated for real-world fire detection or evacuation.

## Senior Project 2 (planned)

- Physical sensors and ESP32.
- Backend and database.
- Sensor data fusion and machine-learning classification.
- Hazard-aware A\* routing.
- Production authentication and guest/permission management.

Further system integration, testing and validation
are planned for Senior Project 2.