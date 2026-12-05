# MSE Builder — Final Patch v6.6

Local Figma development plugin for the My Safe Exit graduation file
(`https://www.figma.com/design/3mBBe4ypBor3526W3hEiIU`, page "Final Graduation Prototype").
It only edits that file, and only when you run **Build** yourself.

## Run (Figma Desktop)
1. Plugins → Development → Import plugin from manifest… → choose `manifest.json` in this folder.
2. Open the graduation file, run the plugin → **Check** (read-only). Expect "Check found work to do" (v6.6 items).
3. **Build**. Expect no errors.
4. **Check** again. Expect "Check passed: Batch 6 is complete and up to date."
5. Present from "Flow 01" and follow `Final-Present-Checklist-v6.6.md`.

Re-running Build is safe: it only rewrites layers it owns (tag `mse/b6r`) and keeps originals in shared plugin data.
The plugin stops on any other file. No network access, no credentials.

## What v6.6 adds (on top of v6.3–v6.5, which are included)
- Settings/Profile email: every `name@example.com` text is bound to the signed-in email (was: Hanan saw rolan@…).
- Set Up subtitle: "Albogami Residence · Owner" bound to new variables `hRoleLineEN/AR` (home · role).
- Members tab: refreshes home name / owner / owner initial before opening Members & Permissions (defensive; see report).
- Member avatars: letter colours now follow the person (copied from the full list), like the backgrounds in v6.5.
- Fire times: "Fire Alert Ended · …" → 6:48 PM, "Updated …" → 20:22, consistent with "Since 18:05" / now 20:22.
- Fire Risk Dashboard: the row holding the compact Notifications card hugs its content (removes the empty gap).
