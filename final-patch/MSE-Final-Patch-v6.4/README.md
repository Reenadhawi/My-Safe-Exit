# MSE Final Patch v6.4 — local Figma plugin
- **Plugin ID:** `mse-builder-dev-2026-b6-v64` · no network access.
- **Scope:** file `3mBBe4ypBor3526W3hEiIU`, page "Final Graduation Prototype" (30:2) only. Any other file or page → STOP, nothing changed.
- **Base:** v6.3. Batch 0–5 designs are not rebuilt. IDs are kept. Reruns are safe: finished items are skipped, nothing is duplicated.

## What Build adds or changes

1. **22 variables** (95 in total; the 73 existing variables and their values are unchanged):
   - account identity: `uNameEN/AR`, `uFirstEN/AR`, `uEmail`, `uInitEN/AR`, `greetEN/AR`;
   - shown home: `hNameEN/AR`, `hJoinedEN/AR`, `hOwnerEN/AR`;
   - Demo Residence owner: `demoOwnerEN/AR`;
   - per-home lists: `memberSetMain` (Albogami members) and `inv_s` / `invSt_s` / `inv_n` / `invSt_n` (each home's new invitation).
2. **Text bindings, exact match only.**
   - Bound texts:
     - "Reena Albogami" / "Rolan" / "Demo User" → account name;
     - "Reena" → first name;
     - "reena@example.com" → email (Log In uses `loginEmail`);
     - avatar "R" → initial;
     - "Welcome, … How would you like to start?" → greeting;
     - "Albogami Residence" / "Demo Residence" → home name;
     - "Successfully Joined as a Guest · …" → the joined home.
   - In both languages.
   - Members lists keep their own rows; their owner row follows the home's owner.
   - Not bound: the Join Existing Home, Create Home, Join as Guest and Reset Password screens, and the invitation list, because they describe a target home or fixed demo rows.
3. **Interactions** (repaired in place):
   - **Account and home identity are set on:** log in, sign up, create home, join, guest join, and the end of a visit (manual, expiry, revocation or log out).
   - **Per home:** each home keeps its own members, latest invitation and notification history.
   - **A new home starts with:** 0 members, no invitations, no notification history, and its creator as owner.
4. **Layout:**
   - **Fire Risk Dashboard:** the Notifications card fills its row (EN and AR, all roles, fire and hallway fire). This applies only when nothing else is in that row; the original size is stored.
   - **Empty invitation message:** it is made visible and wide enough, if it isn't already.

## Steps
1. Plugins › Development › Import plugin from manifest… › `manifest.json`.
2. **Check (read-only).** Expected:
   - "Variables: 73 / 95 (48 existing + 25 / 47 Batch 6)";
   - "(Identity texts and layout fixes are checked after Build …)";
   - "Planned reactions: … invalid: 0";
   - "Check passed: Batch 6 can be built."

   Send the log.
3. **Build** (after approval). Expected:
   - "Variables: 22 created";
   - "Identity texts: hNameEN … · bound now N";
   - "Fire Risk Notifications card: 12 widened" (or the reason it was not changed);
   - "Repaired in place (~240 layers)";
   - "Interactions: … 0 failed";
   - "Variables: 95 / 95";
   - "Batch 6 complete."
4. **Check again.** Expected: "up to date: 1904 / 1904 · Check passed: Batch 6 is complete and up to date."
