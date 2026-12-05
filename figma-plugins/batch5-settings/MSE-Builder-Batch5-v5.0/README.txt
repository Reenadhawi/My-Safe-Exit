MSE Builder — My Safe Exit · Batch 5 v5.0  (Settings — Option A)
Plugin ID: mse-builder-dev-2026-b5-v50 · no network access · works only in file 3mBBe4ypBor3526W3hEiIU
Source: the final approved Claude design (version 1796181444-dd0d) only. Final prototype scope: 62 main frames.

Builds, in the new section "Batch 5 · Settings":
- 6 main frames: EN/AR 29 Settings (state bound to role) · 30 Language (overlay) · 31 Log Out (overlay)
- 10 screen states in 6 sets: Settings role=owner|member|guest (Manage Guest Access owner only; End Guest Visit guest only) ·
  Language (current language marked, LTR/RTL) · Log Out (confirmation)
- 6 variants added to the existing Batch 2 Tab Bar sets: role=owner|member|guest, tab=settings (EN, AR); existing variants untouched
- 2 toast variants: "Guest visit ended" / "انتهت الزيارة" (used by Batch 6 after End Guest Visit)
- 1 new variable: lang (en | ar, default en). The 47 existing variables are reused, never changed.
No Profile / Account Password / Home Management / Home Password / Notification Preferences / About screens, no Warning Alerts.
Batch 0–4, test pages and temporary data are not changed. No duplicates; after an error, run again — only what is missing is built.

Mac · Figma Desktop:
1. Unzip, open "My Safe Exit — Final Graduation Prototype".
2. Plugins > Development > Import plugin from manifest… > manifest.json in this folder.
3. Run "MSE Builder — My Safe Exit · Batch 5 v5.0" > "Check (read-only)" > "Build Batch 5".
4. The log should end with "Batch 5 complete." (Variables: 48 / 48). Copy the whole log and send it back.
