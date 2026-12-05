# My Safe Exit — Flutter App (Preliminary Implementation, Senior Project 1)

**Figma** is the original, completed design prototype; it is not changed by this code.
**Flutter** (this folder) is the preliminary programmed implementation of five selected functions.
Version v7.1 includes visual refinements, mobile layout improvements, interface corrections, and completed local testing and verification. The scope remains limited to the five selected core functions.

A preliminary **Flutter / Dart** implementation of My Safe Exit. It reproduces the original
interfaces (white-and-green identity, red emergency screens, original logo, original floor plan,
room names, doors and exits, Arabic and English) and implements **five core functions** with real
application state, user input and local persistence.

> **Everything here is a simulation.** No physical sensors, ESP32, backend, database, machine learning
> or A\* algorithm is connected. Emergency routes are **predefined demonstration routes** and are
> **not validated for real-world evacuation**.

## The five implemented functions

| # | Function | What is implemented | Main code |
|---|---|---|---|
| 1 | Home Status Monitoring | Normal (Home Safe) and Fire Risk states, dynamic status card, 7 mock sensors with values, "DEMO / Mock data" labels, demo controls | `lib/models/simulation.dart`, `lib/screens/dashboard_screen.dart`, `lib/widgets/demo_controls.dart` |
| 2 | User Location Selection | Pick a room on the floor plan or from room chips, save it locally, change it, kept across navigation and app restarts, used by Emergency Mode | `lib/screens/location_screen.dart`, `AppState.selectRoom` |
| 3 | Fire Alert | Demo control triggers a fire-risk event (Kitchen or Hallway); status updates; Fire Alert screen opens automatically with affected room, readings and start time; access to Emergency Mode | `AppState.triggerFire`, `lib/screens/fire_alert_screen.dart`, `MseApp._onState` |
| 4 | Emergency Mode & Evacuation Route | Opens automatically when the app starts during an active fire (bypasses the dashboard); last selected location; hazard area on the original floor plan; predefined route; Location Unknown; No Route Available (no route drawn); change location; End Simulation → normal dashboard | `lib/models/evacuation_route.dart`, `lib/screens/emergency_screen.dart`, `lib/widgets/floor_plan_view.dart` |
| 5 | Language Switching | Arabic / English, RTL / LTR, all implemented screens translated, saved locally, kept across navigation and log out, restored on reopen | `lib/l10n/strings.dart`, `AppState.setLanguage`, `MaterialApp.locale` |

Predefined demonstration routes (copied from the original prototype, not computed):

| Scenario | From | Result |
|---|---|---|
| Kitchen fire | Family Living Room | Exit 2 |
| Kitchen fire | any other room | Hallway → Exit 1 |
| Hallway fire | Family Living Room | Exit 2 |
| Hallway fire | any other room | **No Route Available** |
| Any | no saved room | **Location Unknown** |

## Other interfaces (UI-only — not functionally implemented)
Splash, Welcome, Create Account, Log In, Set Up Home, Create Home, Join Home, Home Ready, Floor Plan,
Members & Permissions, Guest Access, Settings. They keep the original navigation flow and are marked
in the app with a "UI preview only" / "Demo only" notice. Log In / Create Account check input format
only; **no account is created or verified and passwords are never stored**. Home ID/password are not
checked. Members, guest invitations and QR codes are not functional.

## Requirements
- Flutter **3.22 or newer** (stable channel), Dart **3.x** — declared in `pubspec.yaml`.
- Chrome (Flutter Web). VS Code with the Flutter and Dart extensions (macOS).
- Dependencies: `flutter`, `flutter_localizations` (SDK) and `shared_preferences` (local storage). No API keys or paid services.

## Install and run (macOS, VS Code)
```bash
cd flutter-app
flutter pub get
flutter run -d chrome
```
In VS Code: open the `flutter-app` folder → select **Chrome** as the device → Run ▶ (`F5`).

## What changed in v7.1 (Flutter only)
- **Mobile frame:** on desktop browsers the app is shown as a centred mobile screen, max **430 px** wide, on a neutral background. Phones use the full width. Dialogs and bottom sheets stay inside the frame (`MobileFrame` in `lib/widgets/common.dart`).
- **Matched to the original design source** (`frontend-prototype/MSEApp.dc.html`, read-only):
  - green and red gradient status cards, radius 26;
  - white cards with radius 22, a 1 px #E4EBE7 border and a soft shadow;
  - left-aligned headers with 44 px square buttons;
  - Emergency Mode on white with a red dot in the header, a red Fire Risk card and a 58 px Call Civil Defense button;
  - page colour #FBFCFB, 20 px side padding, filled input fields.
- **Warning Area removed:** no orange room highlight, no orange sensor icons, no legend entry. Green = simulated route, blue = selected location, red = hazard. Room geometry, names, doors, exits, sensors, proportions and routing are unchanged.
- **Unchanged:** the five functions, persistence, simulation controls, the emergency-first launch and the 25 original tests.
- **Interface corrections:** Improved the Location Unknown state and removed duplicate location information in Emergency Mode.
- **Local verification:** Completed static code analysis, automated testing, and manual functional testing.

## Testing and Verification (v7.1)

### Run automated tests

```bash
cd flutter-app
flutter pub get
flutter analyze
flutter test
```

### Local verification results

| Verification | Result | Status |
|---|---|---|
| Static code analysis | No issues found | Passed |
| Automated testing | 54/54 tests passed | Passed |
| Manual functional testing | 10/10 test cases passed | Passed |

Automated testing included application state tests,
unit tests, widget tests, and responsive layout tests.

Manual functional testing covered home status,
location selection and persistence, simulated fire
alerts, evacuation route display and updates,
No Route Available, ending the simulation,
and language switching and persistence.

All tests were conducted using simulated sensor data
and predefined demonstration routes.

These results support the preliminary implementation
within the scope of Senior Project 1. Further integration
and validation are planned for Senior Project 2.

Test cases: `docs/Test-Cases.md`.
## Open in VS Code (macOS)
1. **File → Open Folder… →** `flutter-app`. Install the *Flutter* and *Dart* extensions if asked.
2. Run `flutter pub get` (or accept the prompt).
3. Pick **Chrome** in the device selector (bottom-right), then **Run → Start Debugging** (F5).
4. To check phone sizes: Chrome DevTools → device toolbar → 360 / 390 / 430 px.
5. Tests: the **Testing** panel (flask icon), or `flutter test` in the terminal.

## Demo walkthrough
1. Splash → Welcome → Get Started / Log In (any valid-looking email; demo only) → Set Up Home → Create Home → Dashboard.
2. Dashboard → **Select Location** → tap a room → **Set as My Location**.
3. Dashboard → **Demo controls · simulation only** → *Simulate fire risk · Kitchen* → Fire Alert → **Open Evacuation Route**.
4. Emergency Mode: change location, try *Simulate fire risk · Hallway* (No Route Available), *Clear my location* (Location Unknown).
5. Reload the browser tab during a fire → the app opens directly in Emergency Mode.
6. **End Simulation** → normal dashboard. Switch language with the العربية / English button at any time.

## Resolving SDK compatibility issues
- `flutter --version` must show Flutter ≥ 3.22 / Dart ≥ 3.0. Update with `flutter upgrade`.
- If the web bootstrap fails on an older SDK, or platform files are missing, run
  `flutter create . --platforms web` inside `flutter-app` (it only adds missing files; `lib/` is kept).
- If `flutter pub get` reports a version conflict, run `flutter pub upgrade shared_preferences`.
- Deprecation warnings from newer Flutter versions do not stop the app; `flutter analyze` lists them.

## Known limitations
- Original fonts (Plus Jakarta Sans, IBM Plex Sans Arabic) are not bundled — system fonts are used.
- The floor plan is redrawn with Flutter `CustomPainter` from the original SVG coordinates. The prototype's
  pulsing hazard and route animations are drawn static.
- Visual matching used the design source code as reference; no Figma screenshots were compared pixel by pixel.
  The dashboard's bottom navigation bar of the prototype is not reproduced (navigation uses header buttons and cards).
- Planned for **Senior Project 2:**
  - physical sensors and ESP32;
  - a live backend and database;
  - sensor data fusion and machine-learning classification;
  - hazard-aware A\* routing;
  - production authentication and guest/permission management.
