MSE Builder — My Safe Exit · Batch 4 v4.1  (Members & Guest Access)
Plugin ID: mse-builder-dev-2026-b4-v41 · no network access · works only in file 3mBBe4ypBor3526W3hEiIU
Source: the final approved Claude design (version 1796181444-dd0d) only. All invitations, QR codes and members are simulated data.

Builds 7 main frames per language = 14, in the new section "Batch 4 · Members & Guest Access":
  22 Members & Permissions · 23 Remove Member (overlay) · 24 Guest Access · 25 Custom Duration (overlay) ·
  26 Guest QR Invitation (overlay) · 27 Revoke Invitation (overlay) · 28 Guest Access Ended
- 58 screen states in 14 sets (Components · Screen States · Batch 4), per language:
  Members & Permissions 1 · Remove Member 5 (rolan, hanan, haneen, mashael, done = toast) · Guest Access 1 ·
  Custom Duration 4 (hours, days, weeks, error with Confirm disabled) · Guest QR Invitation 13 · Revoke Invitation 3
  (guest1, guest3, done = toast) · Guest Access Ended 2 (revoked, expired).
- 122 shared part variants in 6 sets (Components · Parts · Batch 4), per language:
  Members Body 16 (every member set; counts, order and avatar colours exactly as Claude draws them) ·
  Duration Chips 6 (24h, 3d, 1w, custom 2 hours / 2 days / 2 weeks) · Invitation List 39 (sample home 26, new home 13,
  including the empty state "No guest invitations yet" / "لا توجد دعوات ضيوف حتى الآن"; newest first).
- 2 variants added to the existing Batch 2 Tab Bar sets: "role=owner, tab=members" (EN, AR). The 12 existing variants of each
  set are not rebuilt or changed (checked by the plugin).
- 12 new string variables in "MSE / Prototype State": memberSet, rmTarget, inviteDur, customState, newInvite, inviteHome,
  guest1Status, newStatus, qrInvite, revokeTarget, guestEndReason, primaryRole. Existing variables reused: role, account, home,
  primaryHome, visiting, guestExpired, room, isFire, scenario.
- Custom Duration uses the simulated number 2 (Figma Present has no numeric input). No Share Invitation.
- Batch 0–3, test pages and temporary data are not changed. Items are found by name and shared plugin data: no duplicates;
  after an error, run again — only what is missing is built.

v4.1 — fixes only the active invitation rows (approved). Run it in the same file after v4.0:
- Rebuilds IN PLACE the 78 "Invitation List" variants (EN 39 + AR 39): same node ids, same instances, same variable bindings.
- Each invitation row keeps Claude's height as its minimum (same padding) and grows when the "Expires … · … left" text needs
  more lines; the name and the expiry line stack in a column that grows with them, so nothing overflows the card in EN or AR,
  and the groups below move down instead of overlapping. Expired / revoked rows keep their design.
- Fonts, colours, spacing and RTL/LTR are unchanged. No new components or variables. Everything else is untouched.

Mac · Figma Desktop:
1. Unzip, open "My Safe Exit — Final Graduation Prototype".
2. Plugins > Development > Import plugin from manifest… > manifest.json in this folder.
3. Run "MSE Builder — My Safe Exit · Batch 4 v4.1" > "Check (read-only)" > "Build Batch 4".
4. The log should show "Batch 4 fix v4.1: 78 / 78 Invitation List variants up to date" and end with "Batch 4 complete."
