# Batch 6 v6.0 — Interaction coverage (generated from the local build)

1,792 button / input layers in the 62 main frames and their components (EN + AR): **1,510 wired · 282 deliberately inert · 0 not covered**.
EN and AR were compared group by group (117 groups): **0 differences**, apart from the destination language.
Each table lists the EN layer; the AR layer at the same position has the same interaction in the AR frames. "Variants" = number of variants of the set that contain the layer.
"stays" = the interaction only sets variables (the bound state changes on the same screen). Destinations listed for one layer are the branches of one conditional (only one is taken).

Inert by design (282): Show or hide password (no shown-password state) · form submit in review states (invalid / exists / wrong / invalidEmail) · Reset Password email field · Confirm Label 'Select Location' when no room is picked (approved v2.3: disabled) · Emergency Route 'Confirm' (Claude shows only a toast, none designed) · Custom Duration number field (simulated value 2) · informational notification items (Claude only marks them read) · 11 Guest Joined 'Scan Invitation' (already joined).

### 00 Device Home

| Layer | Variants | Interaction |
|---|---|---|
| ↪ My Safe Exit | 1 | click → navigate→01 Splash  /  navigate→28 Guest Access Ended  /  navigate→06 Set Up Your Home  /  navigate→19 Emergency Mode  /  navigate→13 Dashboard [sets setupState] |
| Fire Notification | 1 | click → navigate→04 Log In  /  navigate→28 Guest Access Ended  /  navigate→06 Set Up Your Home  /  navigate→19 Emergency Mode  /  navigate→13 Dashboard [sets loginState, setupState] |

### 01 Splash

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Continue | 1 | click → navigate→02 Welcome  /  navigate→28 Guest Access Ended  /  navigate→06 Set Up Your Home  /  navigate→19 Emergency Mode  /  navigate→13 Dashboard [sets setupState] |

### 02 Welcome

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Language | 1 | click → navigate→02 Welcome [sets lang] |
| ↪ Get Started | 1 | click → navigate→03 Create Account [sets signupState] |
| ↪ Log In | 1 | click → navigate→04 Log In [sets loginState] |

### 08 Home Ready

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Go to Home Dashboard | 1 | click → navigate→13 Dashboard |

### 11 Guest Joined

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Back | 1 | click → back |
| ↪ Scan Invitation | 1 | inert (by design) |
| ↪ Continue | 1 | click → navigate→19 Emergency Mode  /  navigate→13 Dashboard |

### Screen · Create Account

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Back | 5 | click → back |
| ↪ Language | 5 | click → navigate→03 Create Account [sets lang] |
| Input · su_name | 5 | click → stays [sets signupState] |
| Input · su_email | 5 | click → stays [sets signupState] |
| Input · su_pw | 5 | click → stays [sets signupState] |
| ↪ Show or hide password | 10 | inert (by design) |
| Input · su_pw2 | 5 | click → stays [sets signupState] |
| ↪ Create Account | 1 | click → stays [sets signupState] |
| ↪ Create Account | 3 | inert (by design) |
| ↪ Create Account | 1 | click → navigate→06 Set Up Your Home [sets account, loggedIn, signupState, visiting, guestExpired, home, role, primaryHome +6] |
| ↪ Log In | 5 | click → navigate→04 Log In [sets loginState] |

### Screen · Log In

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Back | 5 | click → back |
| ↪ Language | 5 | click → navigate→04 Log In [sets lang] |
| Input · li_email | 5 | click → stays [sets loginState] |
| Input · li_pw | 5 | click → stays [sets loginState] |
| ↪ Show or hide password | 5 | inert (by design) |
| ↪ Forgot password? | 5 | click → navigate→05 Reset Password [sets resetState] |
| ↪ Log In | 1 | click → stays [sets loginState] |
| ↪ Log In | 3 | inert (by design) |
| ↪ Log In | 1 | click → navigate→28 Guest Access Ended  /  navigate→06 Set Up Your Home  /  navigate→19 Emergency Mode  /  navigate→13 Dashboard [sets account, loggedIn, loginState, visiting, guestExpired, faPending, home, role +14] |
| ↪ Create Account | 5 | click → navigate→03 Create Account [sets signupState] |

### Screen · Reset Password

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Back | 4 | click → back |
| Input · rp_email | 4 | inert (by design) |
| ↪ Send Reset Link | 4 | click → stays [sets resetState] |
| ↪ Back to Log In | 4 | click → navigate→04 Log In [sets loginState] |

### Screen · Set Up Your Home

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Back | 2 | click → back |
| ↪ Create a Home Become the Home Ow | 1 | click → navigate→07 Create Home [sets createHomeState] |
| ↪ Join an Existing Home Use a Home | 1 | click → navigate→09 Join Existing Home [sets joinHomeState] |
| ↪ Join as a Temporary Guest Scan a | 2 | click → navigate→10 Join as Guest [sets guestScanState] |
| ↪ Log In | 2 | click → navigate→04 Log In [sets home, role, room, scenario, offline, recovered, isFire, notFire +10] |
| ↪ Continue to My Home Albogami Res | 1 | click → navigate→28 Guest Access Ended  /  navigate→06 Set Up Your Home  /  navigate→19 Emergency Mode  /  navigate→13 Dashboard [sets home, role, room, scenario, offline, recovered, isFire, notFire +7] |

### Screen · Create Home

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Back | 4 | click → back |
| Input · ch_name | 4 | click → stays [sets createHomeState] |
| Input · ch_pw | 4 | click → stays [sets createHomeState] |
| ↪ Show or hide password | 8 | inert (by design) |
| Input · ch_pw2 | 4 | click → stays [sets createHomeState] |
| ↪ Create Home | 1 | click → stays [sets createHomeState] |
| ↪ Create Home | 2 | inert (by design) |
| ↪ Create Home | 1 | click → navigate→08 Home Ready [sets home, primaryHome, role, primaryRole, visiting, guestExpired, home_reena, role_reena +29] |

### Screen · Join Existing Home

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Back | 4 | click → back |
| Input · jh_id | 4 | click → stays [sets joinHomeState] |
| Input · jh_pw | 4 | click → stays [sets joinHomeState] |
| ↪ Show or hide password | 4 | inert (by design) |
| ↪ Join Home | 1 | click → stays [sets joinHomeState] |
| ↪ Join Home | 2 | inert (by design) |
| ↪ Join Home | 1 | click → navigate→28 Guest Access Ended  /  navigate→06 Set Up Your Home  /  navigate→19 Emergency Mode  /  navigate→13 Dashboard [sets home, primaryHome, role, primaryRole, visiting, guestExpired, home_reena, role_reena +28] |

### Screen · Join as Guest

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Back | 4 | click → back |
| ↪ Scan Invitation | 1 | click → navigate→11 Guest Joined [sets visiting, guestExpired, role, guestScanState, home, room, scenario, offline +7] |
| ↪ Scan Invitation | 3 | click → stays [sets guestScanState] |

### Part · Tab Bar

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Home | 16 | click → navigate→13 Dashboard |
| ↪ Sensors | 11 | click → navigate→14 Sensor Status |
| ↪ Floor Plan | 16 | click → navigate→15 View Floor Plan |
| ↪ Members | 6 | click → navigate→22 Members & Permissions |
| ↪ Settings | 16 | click → navigate→29 Settings |
| ↪ Alerts | 10 | click → navigate→17 Notifications |

### Part · Bell

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Notifications (whole part) | 3 | click → navigate→17 Notifications |

### Part · Location Card

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Change Location | 7 | click → navigate→16 Select My Location [sets pendingRoom] |
| ↪ Select Location | 1 | click → navigate→16 Select My Location [sets pendingRoom] |

### Part · Confirm Label

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Confirm Location · Bedroom 1 (whole part) | 1 | click → navigate→19 Emergency Mode  /  back [sets room, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1, loc_alsafa +1] |
| ↪ Confirm Location · Bathroom (whole part) | 1 | click → navigate→19 Emergency Mode  /  back [sets room, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1, loc_alsafa +1] |
| ↪ Confirm Location · Bedroom 2 (whole part) | 1 | click → navigate→19 Emergency Mode  /  back [sets room, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1, loc_alsafa +1] |
| ↪ Confirm Location · Hallway (whole part) | 1 | click → navigate→19 Emergency Mode  /  back [sets room, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1, loc_alsafa +1] |
| ↪ Confirm Location · Guest Recepti (whole part) | 1 | click → navigate→19 Emergency Mode  /  back [sets room, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1, loc_alsafa +1] |
| ↪ Confirm Location · Family Living (whole part) | 1 | click → navigate→19 Emergency Mode  /  back [sets room, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1, loc_alsafa +1] |
| ↪ Confirm Location · Kitchen (whole part) | 1 | click → navigate→19 Emergency Mode  /  back [sets room, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1, loc_alsafa +1] |
| ↪ Select Location (whole part) | 1 | inert (by design) |

### Part · Room List

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Bedroom 1 | 8 | click → stays [sets pendingRoom] |
| ↪ Bathroom | 8 | click → stays [sets pendingRoom] |
| ↪ Bedroom 2 | 8 | click → stays [sets pendingRoom] |
| ↪ Hallway | 8 | click → stays [sets pendingRoom] |
| ↪ Guest Reception Room | 8 | click → stays [sets pendingRoom] |
| ↪ Family Living Room | 8 | click → stays [sets pendingRoom] |
| ↪ Kitchen | 8 | click → stays [sets pendingRoom] |

### Screen · Dashboard

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Floor Plan 7 rooms · 2 exits | 12 | click → navigate→15 View Floor Plan |
| ↪ My Current Location | 12 | click → navigate→16 Select My Location [sets pendingRoom] |
| ↪ Recommended Route | 9 | click → navigate→19 Emergency Mode  /  navigate→20 Evacuation Route [sets faPending] |
| ↪ Notifications | 18 | click → navigate→17 Notifications |
| ↪ View all | 12 | click → navigate→14 Sensor Status |
| ↪ ×5 Smoke 6 % Normal | 6 | click → navigate→14 Sensor Status |
| ↪ ×1 Gas 120 ppm Normal | 8 | click → navigate→14 Sensor Status |
| ↪ ×1 Heat 25 °C Normal | 8 | click → navigate→14 Sensor Status |
| ↪ See all | 18 | click → navigate→17 Notifications |
| ↪ Guest invitation created Guest 1 | 6 | inert (by design) |
| ↪ Fire Alert Ended · Kitchen Home  | 13 | inert (by design) |
| ↪ Dismiss | 3 | click → stays [sets recovered, homeStatus] |
| ↪ Fire Alert Ended Home status: No | 6 | inert (by design) |
| ↪ Recommended Route Route Unavaila | 3 | click → navigate→19 Emergency Mode  /  navigate→20 Evacuation Route [sets faPending] |
| ↪ ×5 Smoke 6 % Status Unknown | 2 | click → navigate→14 Sensor Status |
| ↪ ×1 Gas 120 ppm Status Unknown | 2 | click → navigate→14 Sensor Status |
| ↪ ×1 Heat 24 °C Status Unknown | 2 | click → navigate→14 Sensor Status |
| ↪ Connection Lost Updated readings | 3 | inert (by design) |
| ↪ Call Civil Defense · 998 | 6 | click → overlay→21 Call Civil Defense |
| ↪ Open Evacuation Route | 6 | click → navigate→19 Emergency Mode [sets faPending] |
| ↪ ×5 Smoke 11 % Normal | 2 | click → navigate→14 Sensor Status |
| ↪ ×1 Gas 1,850 ppm Fire Risk | 2 | click → navigate→14 Sensor Status |
| ↪ ×1 Heat 69 °C Fire Risk | 2 | click → navigate→14 Sensor Status |
| ↪ Fire Risk · Kitchen Heat 68 °C · | 3 | click → navigate→19 Emergency Mode [sets faPending] |
| ↪ ×5 Smoke 62 % Fire Risk | 2 | click → navigate→14 Sensor Status |
| ↪ Fire Risk · Hallway SD-03 smoke  | 3 | click → navigate→19 Emergency Mode [sets faPending] |
| ↪ Successfully Joined as a Guest · | 1 | inert (by design) |

### Screen · Sensor Status

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Smoke Detectors SD-01 – SD-05 5/ | 10 | click → stays [sets smokeGroup] |
| ↪ Smoke Detectors SD-01 – SD-05 0/ | 2 | click → stays [sets smokeGroup] |
| ↪ Fire Risk · Kitchen Open Route | 2 | click → navigate→19 Emergency Mode [sets faPending] |
| ↪ Fire Risk · Hallway Open Route | 2 | click → navigate→19 Emergency Mode [sets faPending] |

### Screen · View Floor Plan

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Back | 6 | click → back |
| ↪ Fire Risk · Kitchen Open Route | 1 | click → navigate→19 Emergency Mode [sets faPending] |
| ↪ Fire Risk · Hallway Open Route | 1 | click → navigate→19 Emergency Mode [sets faPending] |

### Screen · Select My Location

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Back | 6 | click → back |
| ↪ Fire Risk · Kitchen Open Route | 1 | click → navigate→19 Emergency Mode [sets faPending] |
| ↪ Fire Risk · Hallway Open Route | 1 | click → navigate→19 Emergency Mode [sets faPending] |

### Screen · Notifications

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Back | 24 | click → back |
| ↪ Mark all read | 21 | click → stays [sets notifList, unread] |
| ↪ Guest invitation created Guest 1 | 7 | inert (by design) |
| ↪ Fire Alert Ended · Kitchen Home  | 21 | inert (by design) |
| ↪ Mashael joined the home Role: Me | 7 | inert (by design) |
| ↪ Clear history | 21 | click → stays [sets notifList, unread] |
| ↪ Fire Alert Ended Home status: No | 6 | inert (by design) |
| ↪ Connection Lost Updated readings | 3 | inert (by design) |
| ↪ Fire Risk · Kitchen Open Route | 3 | click → navigate→19 Emergency Mode [sets faPending] |
| ↪ Fire Risk · Kitchen Heat 68 °C · | 3 | click → navigate→19 Emergency Mode [sets faPending] |
| ↪ Fire Risk · Hallway Open Route | 3 | click → navigate→19 Emergency Mode [sets faPending] |
| ↪ Fire Risk · Hallway SD-03 smoke  | 3 | click → navigate→19 Emergency Mode [sets faPending] |
| ↪ Successfully Joined as a Guest · | 7 | inert (by design) |

### Part · Emergency Header

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Home | 1 | click → navigate→13 Dashboard [sets faPending] |

### Part · Route Header

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Back | 4 | click → back |

### Part · Emergency Route

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Confirm | 14 | inert (by design) |
| ↪ Change Location | 14 | click → navigate→16 Select My Location [sets pendingRoom] |
| ↪ Bedroom 1 | 2 | click → stays [sets room, pendingRoom, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1 +2] |
| ↪ Bathroom | 2 | click → stays [sets room, pendingRoom, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1 +2] |
| ↪ Bedroom 2 | 2 | click → stays [sets room, pendingRoom, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1 +2] |
| ↪ Hallway | 2 | click → stays [sets room, pendingRoom, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1 +2] |
| ↪ Guest Reception Room | 2 | click → stays [sets room, pendingRoom, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1 +2] |
| ↪ Family Living Room | 2 | click → stays [sets room, pendingRoom, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1 +2] |
| ↪ Kitchen | 2 | click → stays [sets room, pendingRoom, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1 +2] |

### Part · Evacuation Route Body

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Bedroom 1 | 1 | click → stays [sets room, pendingRoom, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1 +2] |
| ↪ Bathroom | 1 | click → stays [sets room, pendingRoom, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1 +2] |
| ↪ Bedroom 2 | 1 | click → stays [sets room, pendingRoom, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1 +2] |
| ↪ Hallway | 1 | click → stays [sets room, pendingRoom, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1 +2] |
| ↪ Guest Reception Room | 1 | click → stays [sets room, pendingRoom, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1 +2] |
| ↪ Family Living Room | 1 | click → stays [sets room, pendingRoom, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1 +2] |
| ↪ Kitchen | 1 | click → stays [sets room, pendingRoom, loc_reena, loc_rolan, loc_hanan, loc_haneen, loc_mashael, loc_guest1 +2] |

### Screen · Fire Alert

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Home | 2 | click → navigate→13 Dashboard [sets faPending] |
| ↪ Call Civil Defense · 998 | 2 | click → overlay→21 Call Civil Defense |
| ↪ Open Evacuation Route | 2 | click → navigate→19 Emergency Mode [sets faPending] |

### Screen · Emergency Mode

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Call Civil Defense · 998 | 2 | click → overlay→21 Call Civil Defense |

### Screen · Call Civil Defense

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Simulate Call 998 | 1 | click → change_to→state=simulated |
| ↪ Cancel | 1 | click → close |

### Part · Members Body

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Remove Rolan | 8 | click → overlay→23 Remove Member [sets rmTarget] |
| ↪ Remove Hanan | 8 | click → overlay→23 Remove Member [sets rmTarget] |
| ↪ Remove Haneen | 8 | click → overlay→23 Remove Member [sets rmTarget] |
| ↪ Remove Mashael | 8 | click → overlay→23 Remove Member [sets rmTarget] |

### Part · Duration Chips

| Layer | Variants | Interaction |
|---|---|---|
| ↪ 24 Hours | 6 | click → stays [sets inviteDur] |
| ↪ 3 Days | 6 | click → stays [sets inviteDur] |
| ↪ 1 Week | 6 | click → stays [sets inviteDur] |
| ↪ Custom | 3 | click → overlay→25 Custom Duration [sets customState] |
| ↪ 2 Weeks | 1 | click → overlay→25 Custom Duration [sets customState] |
| ↪ 2 Hours | 1 | click → overlay→25 Custom Duration [sets customState] |
| ↪ 2 Days | 1 | click → overlay→25 Custom Duration [sets customState] |

### Part · Invitation List

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Revoke | 31 | click → overlay→27 Revoke Invitation [sets revokeTarget] |

### Screen · Members & Permissions

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Back | 1 | click → back |

### Screen · Remove Member

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Cancel | 4 | click → close |
| ↪ Remove | 1 | click → stays [sets memberSet, home_rolan, role_rolan, loc_rolan, rmTarget] |
| ↪ Remove | 1 | click → stays [sets memberSet, home_hanan, role_hanan, loc_hanan, rmTarget] |
| ↪ Remove | 1 | click → stays [sets memberSet, home_haneen, role_haneen, loc_haneen, rmTarget] |
| ↪ Remove | 1 | click → stays [sets memberSet, home_mashael, role_mashael, loc_mashael, rmTarget] |

### Screen · Guest Access

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Back | 1 | click → back |
| ↪ Generate Guest QR Code | 1 | click → overlay→26 Guest QR Invitation [sets newInvite, newStatus, qrInvite, inviteDur] |

### Screen · Custom Duration

| Layer | Variants | Interaction |
|---|---|---|
| Input · cu_n | 4 | inert (by design) |
| ↪ Hours | 4 | click → stays [sets customState] |
| ↪ Days | 4 | click → stays [sets customState] |
| ↪ Weeks | 4 | click → stays [sets customState] |
| ↪ Cancel | 4 | click → close |
| ↪ Confirm | 3 | click → close [sets inviteDur] |

### Screen · Guest QR Invitation

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Close | 13 | click → close |
| ↪ Done | 13 | click → close |

### Screen · Revoke Invitation

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Cancel | 2 | click → close |
| ↪ Revoke | 1 | click → stays [sets newStatus, guest1Status, revokeTarget] |
| ↪ Revoke | 1 | click → stays [sets newStatus, revokeTarget] |

### Screen · Guest Access Ended

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Scan a New Invitation | 2 | click → navigate→10 Join as Guest [sets guestScanState] |
| ↪ Set Up Your Home | 2 | click → navigate→06 Set Up Your Home [sets setupState, guestExpired] |
| ↪ Log Out | 2 | click → overlay→31 Log Out |

### Screen · Settings

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Language English | 3 | click → overlay→30 Language |
| ↪ Manage Guest Access | 1 | click → navigate→24 Guest Access [sets inviteHome] |
| ↪ Log Out | 3 | click → overlay→31 Log Out |
| ↪ End Guest Visit | 1 | click → navigate→06 Set Up Your Home  /  navigate→19 Emergency Mode  /  navigate→13 Dashboard [sets home, role, room, scenario, offline, recovered, isFire, notFire +9] |

### Screen · Language

| Layer | Variants | Interaction |
|---|---|---|
| ↪ English LTR | 1 | click → close |
| ↪ العربية RTL | 1 | click → navigate→29 Settings [sets lang] |
| ↪ Cancel | 1 | click → close |

### Screen · Log Out

| Layer | Variants | Interaction |
|---|---|---|
| ↪ Cancel | 1 | click → close |
| ↪ Log Out | 1 | click → navigate→04 Log In [sets home, role, room, scenario, offline, recovered, isFire, notFire +10] |

### Screen-level interactions (keys and timers) — identical in EN and AR

| Frame | Triggers |
|---|---|
| 00 Device Home | F H N E D |
| 01 Splash | after 1.8s F H N X E D |
| 02 Welcome | F H N X E D |
| 08 Home Ready | F H N X E D |
| 11 Guest Joined | F H N X E D |
| 03 Create Account | F H N X E D |
| 04 Log In | F H N X E D |
| 05 Reset Password | F H N X E D |
| 06 Set Up Your Home | F H N X E D |
| 07 Create Home | F H N X E D |
| 09 Join Existing Home | F H N X E D |
| 10 Join as Guest | F H N X E D |
| 13 Dashboard | F H N X E D |
| 14 Sensor Status | F H N X E D |
| 15 View Floor Plan | F H N X E D |
| 16 Select My Location | F H N X E D |
| 17 Notifications | F H N X E D |
| 18 Fire Alert | F H N X E D |
| 19 Emergency Mode | F H N X E D |
| 20 Evacuation Route | F H N X E D |
| 21 Call Civil Defense | F H N X E D |
| 22 Members & Permissions | F H N X E D |
| 23 Remove Member | F H N X E D |
| 24 Guest Access | F H N X E D |
| 25 Custom Duration | F H N X E D |
| 26 Guest QR Invitation | F H N X E D |
| 27 Revoke Invitation | F H N X E D |
| 28 Guest Access Ended | F H N X E D |
| 29 Settings | F H N X E D |
| 30 Language | F H N X E D |
| 31 Log Out | F H N X E D |
