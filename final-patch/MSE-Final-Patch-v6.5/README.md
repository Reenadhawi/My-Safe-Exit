# MSE Final Patch v6.5 — local Figma plugin
- **Plugin ID:** `mse-builder-dev-2026-b6-v65` · no network access.
- **Scope:** file `3mBBe4ypBor3526W3hEiIU`, page 30:2 only; any other file or page → STOP.
- **Base:** v6.4 (all earlier steps are included and skipped when already done). Reruns are safe and create no duplicates.
- **Not included:** this patch has not been run in Figma.

## What Build changes (targeted)
1. **Variables:** 4 new, 99 in total: `hOwnerInitEN/AR` (the shown home owner's initial) and `demoOwnerInitEN/AR` (the initial of whoever created Demo Residence). Existing values are unchanged.
2. **Members & Permissions:**
   - the home name is bound to the shown home, so Demo Residence shows "Demo Residence";
   - the owner avatar's initial follows the home owner (G when Guest 1 created the home);
   - each member's avatar keeps its colour from the full list (members=1111) in every variant, instead of the colour of its row position.
3. **Prepared timestamps:**
   - **Cause:** each variant had been captured from the Claude prototype at a different minute. That is why Guest 1 read 14:22 or 15:00, and Since read 18:05 or 18:10.
   - **Fix:** every prepared time in Invitation List, Guest QR, Custom Duration and Revoke, plus every "Since …" text, is set from one simulated time.
   - **Values:**

     | Item | Time |
     |---|---|
     | Simulated "now" | Wed 2 Dec 20:22 |
     | Guest 1 (active) | expires Thu 3 Dec 14:22 |
     | Guest 2 | expired Mon 30 Nov 20:22 |
     | New invitations | 20:22 plus their duration (2 Hours → 22:22) |
     | Revocations | 20:25 |
     | Fire "Since" | 18:05 (Arabic in 12-hour format) |

   - Original texts are kept in shared plugin data.
4. **Empty invitation card:** its containers grow to fit the "No guest invitations yet" message, so it is no longer clipped.
5. **Fire Risk Notifications card:** if the card is a vertical auto-layout card, it becomes a compact horizontal card (icon, label and count in one row). Check reports the card type first; any other type is left unchanged and listed.
6. **Demo account picker:** the fixed role labels are removed (an account's role depends on its current home).

## Steps
1. Import `manifest.json`.
2. Run **Check (read-only)** and send the log. Expected: "Variables: 95 / 99", the counts of items to change, "invalid: 0", "Check passed".
3. After approval, run **Build**. Expected (see `Expected-Logs.txt`): "Variables: 4 created", "Prepared times: N aligned", "Member avatars: … owner initial bound: 32", "Batch 6 complete."
4. Run **Check** again. Expected: "Check passed: Batch 6 is complete and up to date."
