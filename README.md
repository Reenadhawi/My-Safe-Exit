# My Safe Exit — Graduation Project Repository (Senior Project 1)

This repository holds two separate parts:

| Part | What it is | Folder |
|---|---|---|
| **Figma / Claude design prototype** | The original, completed UI/UX design and interactive prototype. Used only as a read-only reference; not modified. | `frontend-prototype/`, `figma-plugins/`, `final-patch/`, `assets/`, `documentation/`, `testing/` |
| **Flutter preliminary implementation** | A programmed Flutter/Dart implementation of five selected core functions, styled to match the design. | `flutter-app/` |

Figma file: https://www.figma.com/design/3mBBe4ypBor3526W3hEiIU (page "Final Graduation Prototype").

## Flutter preliminary implementation
**Purpose:** to show working programmed logic for selected functions in Senior Project 1. It is not a production app.

| # | Function | Status |
|---|---|---|
| 1 | Home Status Monitoring | Implemented, with simulated sensor data |
| 2 | User Location Selection and Persistence | Implemented (local storage) |
| 3 | Simulated Fire Alert | Implemented, with a simulated event |
| 4 | Emergency Mode and Simulated Evacuation Route, including Location Unknown, No Route Available, Change Location and End Simulation | Implemented; predefined demonstration routes, **not validated for real evacuation** |
| 5 | Arabic / English Switching and Persistence (RTL/LTR) | Implemented |

**v7.1 update (Flutter only):**
- visual refinement to match the original design;
- a centred 430 px mobile frame on desktop browsers, with full width on phones;
- the outdated orange **Warning Area** removed from the floor plan and its legend.

Floor-plan geometry, doors, exits and routing are unchanged.

**Simulation limits:** sensor readings, fire events, routes and the Civil Defense call are all simulated. No real call is made. Account, home, member and guest screens are UI-only demos.

**Planned for Senior Project 2:**
- physical sensors and ESP32;
- a live backend and database;
- sensor data fusion and machine-learning classification;
- hazard-aware A\* routing;
- production authentication, guest access and permission management.

### Run and test (VS Code on macOS)
```bash
cd flutter-app
flutter pub get
flutter run -d chrome
flutter analyze
flutter test
```
Or open the `flutter-app` folder in VS Code, pick **Chrome** and press **F5**.

**Testing and Verification (v7.1):**

- Static code analysis (`flutter analyze`): No issues found.
- Automated testing (`flutter test`): All 54 tests passed successfully.
- Manual functional testing: All 10 test cases passed.
- Testing included application state, route demonstration logic, widget behavior, responsive layouts, location persistence, and language support.
- All tests were conducted using simulated sensor data and predefined demonstration routes.
- Further integration and validation are planned for Senior Project 2.

**Supporting documentation:**

- `flutter-app/README.md`
- `flutter-app/docs/Test-Cases.md`
- `documentation/Flutter-Implementation-Summary.md`

---

# Design prototype README (preserved)

# My Safe Exit — Academic Interactive Prototype

My Safe Exit is a bilingual (English / Arabic) mobile app prototype. It helps residents of a smart home respond to a fire risk: it shows the home status, the person's location on a floor plan and a recommended evacuation route, and it manages household members and temporary guests.

> **This is an academic interactive prototype.** All of the following are educational simulations:
> - fire and connection states;
> - sensor readings;
> - evacuation routes, which are predefined;
> - log-in and accounts;
> - QR invitations;
> - the "Call Civil Defense · 998" action.
>
> There is no backend, database, real authentication, sensor hardware, machine learning or path-finding algorithm. No emergency service is ever contacted, and the prototype is not a certified evacuation system.

## Objectives
- Emergency first: when a fire is simulated, opening the app or its notification goes straight to Emergency Mode.
- Clear location → route guidance, and an honest "No Route Available" or "Connection Lost" state when no route is safe or current.
- Role-based access for the Home Owner, Members and Guests, including time-limited guest invitations.
- English (LTR) and Arabic (RTL) interface support.

## Implemented prototype features
- **Account and home setup:** account creation, demo log-in, home creation and joining, guest joining with a simulated QR code.
- **Monitoring:** Dashboard, sensor status, floor plan, notifications (mark all read, clear history), location selection and confirmation.
- **Emergency:** fire alert, Emergency Mode, evacuation route with predefined route states, unknown location, no route available, connection lost and recovered, simulated Civil Defense call.
- **Members and guests:** member removal; guest invitations (24 h, 3 days, 1 week, custom); QR invitation; revocation; expiry; voluntary end of a visit.
- **Settings and language:** settings by role, language switching and persistence, log out.
- **Presentation keys:** F (kitchen fire), H (hallway fire), N (fire ended), X (close the app), E (guest visit expires), D (connection lost / restored).

## Technologies actually used
| Part | Technology |
|---|---|
| `frontend-prototype/` | Claude design-canvas source files (`.dc.html`: HTML, CSS and JavaScript components; `MSEApp.dc.html` holds the app logic and state). Fonts come from Google Fonts: Plus Jakarta Sans and IBM Plex Sans Arabic (SIL Open Font License; referenced, not bundled). |
| Figma file | The 62 main frames (31 screens × 2 languages), components, variants, variables and prototype interactions. |
| `figma-plugins/`, `final-patch/` | Local Figma plugins (JavaScript, Figma Plugin API) and the Python / Node tools that built the Figma file from the prototype source. |
| `testing/local-mock-harness/` | Node.js mock of the Figma Plugin API, plus a Present-mode simulator. |

There is no package.json: the prototype has no npm dependencies.

## Project structure
```
README.md · .gitignore
frontend-prototype/   Claude prototype source, UPDATED in v6.6 (only MSEApp.dc.html changed; see documentation/Source-Code-Changes-v6.6.md)

assets/               logo (full) and app-icon logo mark (PNG)
figma-plugins/        Batch 1–6 builder plugins (latest approved versions) with their sources, data and shared-tools/
final-patch/          MSE Final Patch v6.3–v6.6 (import v6.6 — it includes the earlier ones)
documentation/        project documentation and the approved-requirements log
testing/              test results, pending manual tests, mock reports and harness, Present instructions
```

## How to run
- **Figma prototype (main deliverable):** https://www.figma.com/design/3mBBe4ypBor3526W3hEiIU, page "Final Graduation Prototype".
  1. Open Present.
  2. Choose a flow from the Flows list.
  3. Press "Start in English" or "ابدأ بالعربية".
- **Prototype source:** the `.dc.html` files are Claude design-canvas documents. They run in the Claude artifact viewer, where `Main.dc.html` is the canvas and `MSEApp.dc.html` the interactive app. They are not a standalone web app and have no build step.
- **Figma plugins:** in Figma Desktop, choose Plugins › Development › Import plugin from manifest…, then run **Check** first and **Build** only after review.

## Demo
- **Flows:**

  | Flow | Scenario |
  |---|---|
  | 01 | New user (EN / AR) |
  | 02 | Returning user |
  | 03 | Emergency first |
  | 03b | Unknown location |
  | 04 | No route |
  | 05 | Log in |
  | 06 | Join a home |
  | 07 | Guest |

- **Demo accounts** (fictitious): on Log In, tap the email field to choose Reena (Owner), Rolan, Hanan, Haneen or Mashael (Members), or Guest 1.
- **Languages:** English (LTR) and Arabic (RTL). The chosen language persists through navigation, closing the app, log out / log in, guest sessions and emergencies.

## Testing summary
See `testing/Test-Results.md`, which separates three kinds of result:
1. Passed in actual Figma Present (reported by the student).
2. Passed in local mock testing only.
3. Pending manual verification.

## Current limitations
- Figma is a prepared simulation: form values, QR codes, durations and sensor states are illustrative, not live services.
- Guest invitation identity and revocation across separate accounts are not fully implemented; new invitations may replace the previous simulated invitation.
- Some guest-screen labels may remain fixed. Complete bilingual parity and all keyboard layouts have not been independently verified.
- The source requires the Claude design-canvas viewer; visual execution of the updated source is pending. Figma and source are separate implementations and full parity is not established.
- This is not a real emergency system. Do not use it for real evacuation decisions.
- The original source backup is retained locally, outside this repository.

## Final Figma status
62 main frames, 101 variables, 1,968 reactions on 1,904 layers, and 9 flow starting points, according to the final Figma Check log. The seven targeted English regression checks passed in student Present testing; a brief Arabic review was reported complete.

## v6.6 quick start
1. Figma Desktop → Plugins → Development → Import plugin from manifest → `final-patch/MSE-Final-Patch-v6.6/manifest.json`.
2. The final file is already built. Do not rebuild for ordinary presentation; use Present. For maintenance only, review Check before Build.
3. Present and follow `testing/Final-Present-Checklist-v6.6.md`.
4. Source checks: `node testing/source-v6.6/check-source-v6.6.js frontend-prototype/MSEApp.dc.html`.
The `.dc.html` source runs in the Claude design-canvas viewer; it is not a standalone web app (no build system, backend or database).

