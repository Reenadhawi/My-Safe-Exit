# Final Test Results — v6.6

## Actual Figma Present — student-reported, 4 December 2026

| Regression | Result | Evidence |
|---|---|---|
| Settings email | Pass | Hanan account screenshot shows correct demo email |
| Setup role | Pass | Hanan setup and dashboard show Member |
| Members home name | Pass | Demo Residence screenshot |
| Owner initial | Pass | Demo account shows G in Members and Settings |
| Avatar colours after removal | Pass | Screenshot after Rolan removal: remaining colours match; 4 users, 1 owner, 3 members |
| Event and invitation times | Pass | Fire start screenshot; student confirmed recovered state and QR/list time match |
| Fire dashboard spacing | Pass | Screenshot shows compact Notifications card and reduced gap |

English targeted regression: 7/7. Arabic brief review: reported complete by student; individual Arabic cases were not separately documented here. These are prototype checks, not real-world safety validation or a formal usability study.

## Actual Figma plugin logs (student supplied)
Check → Build → Check passed. Final: 62/62 main frames, 101/101 variables, 9/9 launchers, 1,968 reactions on 1,904 layers, zero invalid planned reactions, all 1,904 targets up to date. Build repaired 108 layers, 34 letter colours and 12 row gaps; 140 additional timestamps aligned. Existing component counts unchanged.

## Local automated checks
The supplied v6.6 report records 646/646 mock Present checks and a successful idempotent build. Mock results are not actual Figma execution. The supplied source checker was rerun during packaging; output follows:

```text
PASS app script parses
PASS avatar colour no longer depends on list position
PASS avatar colour keyed by account
PASS colours unchanged after removing a member
PASS fire Notifications card is full-width row when fire
PASS demo account picker present
PASS picker fills local demo fields only (no network)

7 passed, 0 failed
```

## Pending and limitations
Updated source visual execution in Claude viewer remains pending. Full source/Figma parity, exhaustive bilingual keyboard testing and real hardware/backend integration are not established. Guest invitation revocation across accounts remains limited in simulation. Earlier reports and checklists are retained as historical evidence, not current pass/fail claims. No real fire, emergency calls or live sensors were tested.
