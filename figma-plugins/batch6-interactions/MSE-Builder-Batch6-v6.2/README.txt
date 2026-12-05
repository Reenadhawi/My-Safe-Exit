MSE Builder — My Safe Exit · Batch 6 v6.2  ("Batch 6.1 functional fixes")
Plugin ID mse-builder-dev-2026-b6-v62 (new ID, because v6.1 is already imported) · no network · file 3mBBe4ypBor3526W3hEiIU, page 30:2 only.

Targeted in-place repair of the Batch 6 interactions already in the file. Nothing is rebuilt, deleted or duplicated:
no new variables (72 stay), no new frames, components or flows; the 62 screens, IDs, designs and bindings are untouched.
Only interactions whose content changed are rewritten (expected: 194 layers); the other 1,694 are kept as they are.
Every rewritten interaction is read back and compared with what was written; any difference is reported as an ERROR.

1. Plugins > Development > Import plugin from manifest… > manifest.json in this folder.
2. Run "Check (read-only)". Expected: "Interaction targets resolved: 1888 · nothing missing", "Planned reactions: 1950 on 1888 layers ·
   invalid: 0", "Batch 6 interactions up to date: 1694 / 1888", "Check passed: Batch 6 can be built." Send the log.
3. Only after approval: "Build Batch 6". Expected: "Reaction check: IF / ELSE and AND / OR conditions stored exactly …",
   "Repaired in place (194 layers): …", "Interactions: 194 layers wired, 1694 already up to date, 0 left unchanged, 0 failed",
   "Batch 6 complete." A second Check: "Batch 6 interactions up to date: 1888 / 1888 · Check passed: Batch 6 is complete and up to date."
4. Present testing: Present-Testing-Checklist.md.
