# Source Code Changes — v6.6

- **Original (unchanged backup):** `frontend-prototype-original-backup/` (copy of the Claude source, `zz-*` scratch files excluded).
- **Updated:** `frontend-prototype/` — only `MSEApp.dc.html` changed. Diff it against the backup to see every change.

## Changes in `MSEApp.dc.html`
| Change | Where | Fixes |
|---|---|---|
| Avatar colour keyed by account (`Object.keys(s.accounts).indexOf(em)`), not list index `i` | members list in `renderVals()` | v6.5 #5 (colours shift after removal) |
| New view prop `nc` (row layout, `grid-column: 1 / -1`, no min-height when `fire`) used by the Notifications quick card | `renderVals()` + card markup | v6.5 #7 (fire whitespace), v6.4 compact card |
| New view props `demoLbl`, `demoAccts` + chip list under Log In; a chip fills the email/password fields from the existing demo accounts | `renderVals()` + Log In markup | v6.3 demo account selection |

No backend, no network, no new credentials (the fictitious demo passwords already in the source are reused).

## Fix location per issue
| Issue | Figma | Source |
|---|---|---|
| 1 Email in Settings | v6.6 binding | already dynamic |
| 2 Set Up role line | v6.6 binding | already dynamic (`setupHomeSub`) |
| 3–4 Members home / owner initial | defensive refresh (cause unconfirmed) | already dynamic |
| 5 Letter colours | v6.6 | **changed** |
| 6 Fire times | v6.6 | already clock-based |
| 7 Fire whitespace | v6.6 | **changed** |
| Demo account picker | v6.3 overlay 91 | **added** |

## Verification
`node testing/source-v6.6/check-source-v6.6.js frontend-prototype/MSEApp.dc.html` → 7 passed. Not rendered in the viewer (pending).
