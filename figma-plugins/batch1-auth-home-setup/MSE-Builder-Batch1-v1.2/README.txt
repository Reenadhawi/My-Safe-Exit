MSE Builder — My Safe Exit · Batch 1 v1.2
Plugin ID: mse-builder-dev-2026-b1-v12

Mac · Figma Desktop:
1. Unzip MSE-Builder-Batch1-v1.2.zip.
2. Open the new file "My Safe Exit — Final Graduation Prototype" in Figma Desktop.
3. Menu: Plugins > Development > Import plugin from manifest… and choose manifest.json in the unzipped folder.
4. Plugins > Development > MSE Builder — My Safe Exit · Batch 1 v1.2.
5. Click "Check (read-only)" first. Then click "Build Batch 1" and wait (a few minutes); keep the file open.
6. The log must end with "Batch 1 complete." and "Main frames: 24 / 24".
7. If it stops with an error, click "Build Batch 1" again: finished parts are kept, nothing is duplicated.
8. Only after a complete result: "Remove temporary data" deletes the temporary compressed parts stored earlier (b1c0…b1c6). Nothing else.
9. Copy the whole log text and send it back.
If the log says "STOP: the file key could not be read", nothing was changed — report it before any other check method is used.

v1.2 — visual fixes, refreshed IN PLACE (same node ids, instances, variable bindings):
- Field icons drawn above the input background (positioned elements paint on top, as in the browser).
- Wrapping rows ordered by line, then by horizontal position (e.g. "Have another account? Log In").
- Single-line text with CSS "normal" line height keeps the height measured in Claude (fixes the AR Guest Joined chips/button overlap).
- Finds existing items by name and by shared tags (setSharedPluginData), so any plugin version recognises them: no duplicates.
- Never creates a second copy: if two items with the same name exist it reports and leaves them unchanged.
- Device Home fire notification re-bound to isFire after the refresh.
- Logos, variables, test pages and temporary data are not changed. Run again after an error: refreshed items are skipped.
