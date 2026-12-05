# MSE Final Patch v6.3 (local Figma plugin)
Plugin ID `mse-builder-dev-2026-b6-v63` · no network · file `3mBBe4ypBor3526W3hEiIU`, page `Final Graduation Prototype` (30:2) only.
Targeted, re-runnable repair on top of Batch 6 v6.2. It does not rebuild screens or touch Batches 0–5 designs; finished items are kept, never duplicated.

**Adds / repairs**
1. **Emergency Mode · Confirm:** saves the shown room for the account, stays in Emergency Mode, and shows a "Location confirmed" toast (new helper overlay `EN|AR / 90`, closes after 2 s).
2. **Demo account selection:** tapping the email field on Log In opens a picker (helper overlay `EN|AR / 91`) for Reena (Owner), Rolan, Hanan, Haneen, Mashael (Members) and Guest 1 (no home).
   - The Log In email text is bound to the new variable `loginEmail` (variable 73), so it shows the chosen account.
   - Log In then restores that account's home, role, location and home state.
3. All v6.2 fixes are kept: IF/ELSE-only conditionals (the Figma storage limit), the floor-plan outline following the confirmed room, login restoration, and emergency first.

**Run in Figma Desktop**
1. Plugins > Development > Import plugin from manifest… > `manifest.json`.
2. Run **Check (read-only)**. Expected: "Interaction targets resolved: 1888 · nothing missing" (the helper overlays are counted once built), "invalid: 0", "Check passed: Batch 6 can be built."
3. After approval, run **Build**. Expected:
   - "Variables: 1 created" (73 / 73);
   - "Helper overlays: 4 built … Log In email text bound to loginEmail: N new" (N ≥ 2);
   - "Reaction check: IF / ELSE …";
   - "Repaired in place (~236 layers)";
   - "Interactions: … 0 failed · … on 1904 layers";
   - "Batch 6 complete."
4. Run Check again. Expected: "Batch 6 interactions up to date: 1904 / 1904".
