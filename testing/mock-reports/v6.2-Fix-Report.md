# Batch 6 · v6.2 ("Batch 6.1 functional fixes") — fix report

**Confirmed** = checked in the real file (read-only) or in the Claude source. **Assumption** = probable, still to be confirmed in Present.

## Root causes

### 1. Confirmed — Figma shortens multi-branch conditionals (explains bugs 1, 2, 3, 6 and 9)
Through the plugin API, Figma accepted conditionals with 3 or more branches, but it stored only **IF + ELSE**:
- the 2nd branch lost its condition and became ELSE;
- all branches after it were deleted;
- no error was shown.

The real file, read back on 3 Dec, shows the effect:

| Interaction | Written | Stored by Figma |
|---|---|---|
| App Icon | 5 branches | IF not logged in → Splash · **ELSE → 28 Guest Access Ended** |
| Log In / Join Home | launch target | IF … → 28 · **ELSE → 06 Set Up (new)** |
| Home status (after F / H / N / D / join) | 5 branches | IF fire → fire · **ELSE → fireHall** |
| Unread count | 4 branches | IF … → 1 · ELSE → 2 |
| Account loads (home, role, room) | 8 branches | IF reena … · **ELSE → Rolan's values** |

This one cause gives every symptom observed in Present:
- **Bugs 1 and 3** (Flows 02, 03, 03b): the app opened 28 Guest Access Ended. "Revoked" is the default reason, so that is the text shown.
- **Bug 2**: Log In always landed on Set Up · new.
- **Bug 3** (Flow 06): Join Home landed on Set Up.
- **Bug 6**: the fire state did not change correctly.
- **Bug 9**: "Hallway Fire Risk" appeared right after joining as a guest.

My earlier mock accepted multi-branch conditionals, so the local tests could not catch this.

**Fix:**
- Every conditional is now written as a single IF, or as IF / ELSE.
- Longer chains become consecutive single IFs. Their conditions exclude each other, and the compiler proves that an earlier branch cannot make a later one true. It refused 2 unsafe chains during development.
- Before wiring, the plugin writes a test conditional (IF / ELSE, AND / OR, NOT_EQUAL, variable-to-variable), reads it back, and stops if Figma changed it.
- Every rewritten interaction is compared after saving.
- The mock now rejects any conditional that Figma would shorten.

### 2. Confirmed — stale Bedroom 2 outline (bug 7)
- On 15 View Floor Plan, the blue room outline ("Room Selection") is bound to `viewRoom`.
- The launchers set `viewRoom` to Bedroom 2, and no interaction updated it afterwards.
- In Claude, `setRoom` clears the view selection.

**Fix:** `viewRoom` now follows the confirmed room on every change (Confirm, room chips, log in, guest join and end, sign up, no home). Choosing a room on the selection screen without confirming does not move it. Floor plan geometry is unchanged.

### 3. Confirmed — Emergency Mode Confirm (bug 4)
v6.0 left it without an interaction on purpose: in Claude it only shows a "Location confirmed" toast, and no toast is designed.

**Fix:** Confirm now:
- saves the shown room as the current account's location, and refreshes `pendingRoom` and `viewRoom`;
- stays on Emergency Mode, where the route already follows the room;
- shows no route while offline, through the existing visibility binding.

### 4. Bug 5 — launchers
Each launcher already sets all 72 variables (confirmed in the file: 73 actions, all literal values). The "stale states" came from root cause 1, not from the launchers.

### 5. Bug 8 — Dashboard cards (assumption)
Owner, Member and Guest normal variants in the file contain every card from the original:
- the location and status section;
- the Floor Plan, Location, Route and Notifications cards;
- sensors (owner and member);
- recent notifications.

Each has a working inner scroll area (682 px tall, 807–898 px of content), with a fixed header and tab bar. Most likely, the wrong home status from root cause 1 showed a fire or hallway variant, which has different cards. Please re-check after this fix; no design was changed.

## Behaviour changes requested in your report
**Log In** (§5): Log In now leads to the screen that fits the account:

| Account | After Log In |
|---|---|
| Has a home, no fire | 06 Set Up · Continue to My Home / Join as a Temporary Guest |
| Has a home, active fire | 19 Emergency Mode directly (emergency first) |
| No home | 06 Set Up · the three new-user options |

**Continue to My Home** restores the account's own home, role, location and home state, then opens Dashboard or Emergency Mode. A removed member still has no home after logging in.

## Exact changes
- **Variables:** none added or changed. 72 remain; default values are untouched.
- **Interactions:**
  - Rewritten in place: **194 layers**, the same in EN and AR. These are:
    - the App Icon, Fire Notification and Splash Continue (plus the Splash 1.8 s timer);
    - the form submits (Create Account, Log In, Create Home, Join Home) and Scan Invitation;
    - Set Up Continue to My Home / Log In, and Confirm Location;
    - Room chips (Emergency Route and Evacuation Route Body) and Change Location / Select Location;
    - **Emergency Route Confirm: 28 layers newly wired**;
    - Dashboard Dismiss / Recommended Route, Settings End Guest Visit, and Log Out;
    - Guest Access Generate, Remove / Revoke, and the duration chips;
    - the presentation keys on all 62 frames.
  - The other 1,694 layers are unchanged. The Build log lists every repaired group ("Repaired in place …").

## Focused regression (local mock, not Present)
Mock results are not a substitute for your Present test.

**Results**
- **Upgrade from your real state:** v6.1 was built with Figma's shortening reproduced, then the new version was run on top: 194 repaired, 1,694 kept, 0 errors, "complete and up to date". No conditional Figma would shorten remains, and the earlier batches are unchanged.
- **Present simulation:** 584 checks, EN and AR, in 3 execution modes, all passed.
- **Clean build, rerun, partial failures, existing interactions, hand edits, wrong file:** all passed. The 1,792 button layers are 1,538 wired, 254 deliberately inert and 0 uncovered.

**Scenarios added this round**
- Flow 02 → Dashboard.
- Flow 03 and 03b → Emergency Mode, from the App Icon and from the notification.
- Log In → Set Up · Continue → own Dashboard (owner and member).
- A removed member gets no home.
- Flow 06 → member Dashboard with unknown location, and still a member after logging out and in again.
- Flow 04 Confirm, online and offline.
- The plan outline follows Bedroom 1 and then Family Living Room.
- The F / H / N / D state sequence.
- Joining as a guest shows a normal home.
- Owner as guest through Log In, with the primary home restored.

## Remaining limitations (unchanged — need approval or new design)
- **Toasts:** "Location confirmed / updated", "Guest visit ended / expired" and "Joined …" have no designed frame or state, so they are not shown. The state changes happen. Showing them needs approved helper toast frames.
- **Log In fields and names:**
  - The prepared Log In fields show reena@example.com for every account.
  - Greetings and names are fixed text in each role's variant.
  - Showing the selected account needs approval: either text bindings to a new variable, or extra variants.
- **New homes:** Set Up "Continue to My Home" names Albogami Residence, and the Members list shows the Albogami members, for a newly created home too (only those designs exist).
- **Fire Alert:** opens at once (Figma has no wait action); keys must be confirmed with the Arabic layout in Present.
