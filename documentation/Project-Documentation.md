# My Safe Exit — Project Documentation

## 1. Project Overview
My Safe Exit is a bilingual academic prototype of a smart-home fire-safety app. The interface and its logic were designed as an interactive Claude prototype (`frontend-prototype/`). The prototype was then rebuilt as a native, editable Figma prototype with local plugins (Batches 1–6 and a Final Patch). Everything that looks like a service is simulated: fire, sensors, routes, accounts, QR invitations and calls.

## 2. UI Implementation Summary
- **Figma page** "Final Graduation Prototype":
  - 62 main frames: 31 screens in EN and in AR;
  - component-set "screen states" whose variants are bound to variables;
  - shared parts: Tab Bar, Bell, Location Card, Room List, Emergency Route and others;
  - floor-plan components.
- **Variables:** 73 in "MSE / Prototype State".
- **Presentation section:**
  - 9 flow launchers, each setting every variable;
  - 2 helper overlays per language: the "Location confirmed" toast and the demo-account picker.
- **Fonts:** Plus Jakarta Sans for EN. AR uses Noto Sans Arabic in Figma, while the Claude source uses IBM Plex Sans Arabic; the switch is a deferred Final Polish item.

## 3. Screen Inventory (EN and AR each)
| Group | Screens |
|---|---|
| Phone and start | 00 Device Home · 01 Splash · 02 Welcome |
| Account | 03 Create Account · 04 Log In · 05 Reset Password |
| Home setup | 06 Set Up Your Home · 07 Create Home · 08 Home Ready · 09 Join Existing Home · 10 Join as Guest · 11 Guest Joined |
| Home and monitoring | 13 Dashboard · 14 Sensor Status · 15 View Floor Plan · 16 Select My Location · 17 Notifications |
| Emergency | 18 Fire Alert · 19 Emergency Mode · 20 Evacuation Route · 21 Call Civil Defense |
| Members and guests | 22 Members & Permissions · 23 Remove Member · 24 Guest Access · 25 Custom Duration · 26 Guest QR Invitation · 27 Revoke Invitation · 28 Guest Access Ended |
| Settings | 29 Settings · 30 Language · 31 Log Out |

## 4. Navigation and User Flows
| Flow | Path |
|---|---|
| 01 New user | App Icon → Splash → Welcome → Create Account → Set Up → Create Home → Home Ready → Dashboard |
| 02 Returning user | App Icon → Dashboard |
| 03 Emergency first | Fire notification or App Icon → Emergency Mode |
| 03b Unknown location | Emergency Mode asks for the room first |
| 04 No route | Hallway fire: no route available |
| 05 Log in | Log In (choose demo account) → Set Up "Continue to My Home" → Dashboard, or Emergency Mode if a fire is active |
| 06 Join a home | Join Existing Home → Member Dashboard |
| 07 Guest | Join as Guest → scan → Guest Joined → guest Dashboard → E → Guest Access Ended |

Emergency first applies everywhere: an active fire on the account's home always opens Emergency Mode.

## 5. Role and Permission Matrix
| Feature | Owner | Member | Guest |
|---|---|---|---|
| Dashboard, Floor Plan, Location, Emergency | ✓ | ✓ | ✓ |
| Sensor Status | ✓ | ✓ | ✗ |
| Notifications tab "Alerts" | via Bell | ✓ | ✓ |
| Members & Permissions, Remove Member | ✓ | ✗ | ✗ |
| Manage Guest Access (invite, QR, revoke) | ✓ | ✗ | ✗ |
| End Guest Visit | ✗ | ✗ | ✓ |
| Language, Log Out | ✓ | ✓ | ✓ |

A removed member loses their home, role and location, and cannot regain them by logging in. Joining again with the home password restores membership.

## 6. Prototype State Management
**Claude source:** `MSEApp.dc.html` keeps `accounts`, `homes` with their own scenario (`sc`), `locs`, `notifs` and `screen`, and uses `launchTarget()` for emergency first.

**Figma:** the same model is expressed as variables.

| Variables | What they hold |
|---|---|
| `account`, `loginEmail`, `loggedIn` | the signed-in account |
| `home`, `role`, `primaryHome`, `primaryRole`, `visiting` | the shown home and the account's own home |
| `home_<acct>`, `role_<acct>`, `loc_<acct>` | per-account data |
| `scn_main/host/demo`, `off_main/host/demo` | per-home fire and connection state, kept independent |
| `scenario`, `isFire`, `offline`, `homeStatus`, `unread` | the derived view |
| `room`, `pendingRoom`, `viewRoom` | the location (confirmed, being chosen, highlighted on the plan) |
| `memberSet`, `inviteDur`, `newInvite`, `guest1Status`, `newStatus`, `qrInvite`, `revokeTarget`, `guestEndReason` | members and invitations |
| `lang` | the language |
| `flowId`, `faPending` | presentation |

Figma stores only IF / ELSE conditionals, so longer branches are written as mutually exclusive single IFs (Batch 6 v6.2).

## 7. Figma Implementation Summary
| Batch | Approved version | Content |
|---|---|---|
| 1 | v1.2 | auth and home setup, plus foundations (styles, logo, variables) |
| 2 | v2.3 | home and monitoring, floor plan, parts |
| 3 | v3.1 | fire alert and emergency |
| 4 | v4.1 | members and guest access |
| 5 | v5.0 | settings, language, log out |
| 6 | v6.0 → v6.1 → v6.2 | interactions, animations, launchers, flows |
| Final Patch | v6.3 | Emergency Confirm toast, demo-account picker, Log In email binding |

**How the builders worked:**
- Each builder is idempotent and file-guarded.
- Specs were extracted from the Claude prototype (`shared-tools/`) and converted by `figjs/convert2.js`.
- Every plugin has a read-only Check and a Build.

There is no separate Batch 0 plugin; the foundations are part of Batch 1.

## 8. Known Limitations
**Figma limitations**
- Figma keeps only IF / ELSE per conditional, and has no "wait" action, so Fire Alert opens at once.
- A dialog cannot be opened with Smart animate (Dissolve is used instead).
- Keyboard shortcuts are stored as physical key codes. They should work with an Arabic keyboard layout, but this must be confirmed in Present.

**Fixed texts in the design**
- Greeting names: the Owner variant shows Reena and the Member variant Rolan.
- Guest screens show "Albogami Residence" even when visiting the host home, which is a separate home in the data.
- A newly created home shows the Albogami member list.
- "Continue to My Home" names Albogami Residence.

**Missing feedback (no toast designed):**
- "Location updated" (Select My Location), "Guest visit ended / expired" and "Joined".
- "E" pressed by the Owner, which would make invitations expire (no expired-row state exists).

**Intended designs**
- In Fire Risk the Dashboard shows the emergency banner (Call Civil Defense, Open Evacuation Route) instead of the Floor Plan, My Current Location and Recommended Route cards. This matches the original Claude design.

**Simulated by design**
- Text input: tapping a field shows the prepared filled state.
- Custom duration uses the value 2.
- Review states (invalid, wrong, expired QR, …) are not on a click path.

**Final Polish, deferred:**
- 18 tight EN invitation rows;
- the ✓ alignment in 2 EN confirm variants;
- the IBM Plex Sans Arabic font switch;
- the guest expiry time (EN/AR) and the fire-area name in notifications (to be verified).

## 9. Final Change Log
| Version | Change |
|---|---|
| v6.0 | interactions on 1,888 targets, 24 variables, 9 launchers, QR scan line, pulse loops |
| v6.1 | Fire Alert opens with Dissolve (Figma refused Smart animate); duplicate automatic flows removed |
| v6.2 | **Root cause:** Figma shortened multi-branch conditionals to IF / ELSE, which caused the wrong "Guest access revoked" screen, login and join landing on Set Up, and a hallway fire after joining. All conditionals were rewritten as exclusive single IFs, with a read-back check. Also: the floor-plan outline follows the confirmed room; Emergency Confirm saves the location; Log In → Set Up "Continue to My Home" for accounts with a home. |
| v6.3 Final Patch | "Location confirmed" toast; demo-account picker on Log In (Owner, 4 Members, Guest 1); Log In email bound to `loginEmail`; owners and members visit the separate host home as guests, never their own home |

| v6.4 Final Patch | 22 identity / per-home variables (95 in total); exact-text bindings for account name, email, initial, greeting and home name; per-home members, invitations and notifications; Demo Residence owned by its creator; Fire Risk Notifications card fills its row; empty invitation message ensured. Figma only; the Claude source was unchanged. See `v6.4-Final-Report.md`. |
| v6.5 Final Patch | Members screens show the shown home's name and its owner's initial; avatar colours fixed per person; all prepared invitation, QR, custom-duration and "Since" times come from one simulated time; the empty invitation card fits its message; compact Fire Risk Notifications card; no fixed roles in the demo picker. Figma only; the Claude source is unchanged. See `v6.5-Report.md`. |
