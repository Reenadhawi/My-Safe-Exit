# Test Results — honest status

| Status | Meaning |
|---|---|
| **A. Passed in actual Figma Present** | reported by the student on 3 Dec 2026 |
| **B. Passed in local mock testing only** | Node mock of the Figma API plus a Present simulator — **not** proof of Figma behaviour |
| **C. Pending manual verification** | not yet tested by the student |
| **D. Known limitation** | see `documentation/Project-Documentation.md` § 8 |

## A. Passed in actual Present (reported)
- **Flow 07, guest:** join as a temporary guest; guest role, home name and remaining time shown; E expires the visit → Guest visit expired with its 3 actions → back to Set Up Your Home without logging in again.
- **Location:** selecting Bedroom 1 and the Family Living Room moved the marker; Change Location works.
- Most other Batch 0–5 screens and interactions ("most tests passed").

**Earlier failures, fixed in v6.2 / v6.3, waiting for a re-test:**
- the "Guest access revoked" screen (Flows 02, 03, 03b);
- login restoration;
- Flow 06;
- Emergency Confirm;
- the stale Bedroom 2 outline;
- the hallway fire after joining.

## B. Local mock (v6.3)
- **Build and rerun:**
  - 1,904 targets, 0 invalid;
  - rerun writes nothing new;
  - partial failures recover on the next run;
  - earlier batches identical (hash of 33,694 layers).
- **Your current file state:** upgrading from the v6.1 interactions (stored shortened, as Figma did) repairs 236 layers in place and keeps the rest.
- **Present simulation:** 610 checks in EN and AR, passing in 3 execution modes. They cover:
  - all 9 launchers and launcher independence;
  - log-in restoration (Owner, Rolan, Guest 1, removed member);
  - Owner, Member and Guest permissions;
  - guest expiry, voluntary end, revocation and logout restoration;
  - joining a home;
  - emergency first (app icon and notification);
  - location confirmation and the plan outline;
  - F / H / N / D state synchronisation;
  - invitations (1 week, custom 2 hours, revoke Guest 3 and Guest 1);
  - member removal.
- **Coverage:** 1,792 button layers, 0 not covered.

## C. Pending manual verification (Present, EN and AR)
1. **Flows 02 / 03 / 03b:** Dashboard / Emergency Mode, from both the App Icon and the notification.
2. **Log In:** the picker shows Rolan → Continue to My Home → Member Dashboard; Guest 1 → the three new-user options.
3. **Flow 04:** Confirm shows "Location confirmed" and stays on Emergency Mode.
4. **Flow 06:** Join Home → Member Dashboard; log out and in again → still a Member.
5. **Floor Plan:** only one outline appears (no Bedroom 2).
6. **Keys:** F / H / N / X / E / D with the English **and** Arabic keyboard layouts.
7. **Flow 07:** the home is normal after joining.
8. **Owner as guest:** Log In → Join as a Temporary Guest → host home → End Guest Visit → own home.
9. **Invitations:** custom duration, 1 week, member removal, revoked and expired guest access (§7 of the final request; not yet manually tested).
10. **Toasts:** the Remove, Revoke and Call toasts close by themselves.

The detailed checklist is in `Present-Mode-Testing-Instructions.md`. Mock reports from earlier versions are in `mock-reports/`.
