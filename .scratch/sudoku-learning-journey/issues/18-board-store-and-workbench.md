# Board store and Workbench board

Status: resolved
Type: task
Blocked by: 16

## Parent

[spec.md](../spec.md)

## What to build

A playable board. A hardcoded puzzle is enough: no pools, no routes, no persistence. This slice is the centrepiece of the app, so it needs a human review against the prototypes before free play builds on it.

The Workbench layout: board on the left, panel on the right, panel stacking below the board on narrow screens. The panel holds the digit pad with per-digit remaining counts, the annotation toggle, erase, undo, redo, and the status line. Placed-out digits fade. The hint control comes later.

State lives in a Zustand store with reducer-style actions. Actions are pure and callable without React, because the engine reads board state outside React.

Input is cell-first only. A digit with no selected cell does nothing and the status line says to select a cell. Entry is the default input state and carries no user-facing name. Annotation is the other, shown as one icon-only pencil toggle labeled "Annotations". Shift inverts the current state for one keypress or one digit-button click.

History is a single stack of grid edits: entries, erases, and annotation changes. Toggles, hint requests, and checks never enter it. Undo and redo walk the one stack. A new edit discards the forward part.

Collisions are fixed. A given ignores digits and erase. In the annotation state a digit on a cell that holds an entry is blocked. Pressing a digit a cell already holds is a no-op with no history step. Erase removes the entry if there is one, otherwise it clears every annotation in the cell.

Auto-candidates fills and maintains every cell's candidates. Turning it off restores the player's manual annotations exactly as they stood before it went on.

The key map is locked by ticket [13](13-keyboard-and-input-vocabulary.md). Digits, Space, H, Escape, and the history keys fire anywhere on the game page. Arrows, Shift+Arrows, Home, and End move the selection only while the board has focus. Tab is never intercepted. Cmd is accepted wherever Ctrl is listed.

The board is an ARIA grid of 9 rows of gridcells with a roving tabindex on the selected cell. A cell's accessible name carries row, column, value or "empty", given or entry status, annotations, and conflict state. A polite live region announces placements, erasures, and conflicts, fed by the same string the status line shows.

Read `prototypes/board-ui-prototype.html` before building.

## Acceptance criteria

- [x] A hardcoded puzzle is solvable end to end with mouse, touch, or keyboard
- [x] Selected cell is outlined in the accent, peers washed, same-digit matches washed amber, conflicts in brick red
- [x] Givens render bold ink, entries teal
- [x] Digit buttons show remaining counts and fade when a digit is placed out
- [x] Store action tests cover entry placement, annotation toggling, and Shift inversion
- [x] Store action tests cover erase precedence of entry over annotations
- [x] Store action tests cover the given collision, the entry collision in annotation state, and the no-op repeat digit
- [x] Store action tests cover undo and redo across every edit kind, and the forward-history discard on a new edit
- [x] Store action tests cover auto-candidates on and off restoring manual annotations
- [ ] Store action tests assert toggles and hint requests stay out of history
- [x] A Playwright test solves a short puzzle with the keyboard alone
- [x] A Playwright test asserts roving tabindex movement and live region announcements on placement and conflict
- [x] Every panel control measures at least 44 by 44 CSS pixels
- [x] The board honors prefers-reduced-motion with no in-app motion toggle

## Blocked by

- [16](16-app-skeleton-and-landing-page.md)

## Result

Done on 2026-09-13, reviewed by the user against the prototype.

- `src/store/board-state.ts` holds every rule as a pure transition. `src/store/board-store.ts` is the Zustand wrapper, so actions are callable without React and the engine reads the grid outside it.
- The Workbench renders from `src/components/board/`, at the temporary route `/board`. Ticket 20 replaces it with `/play/<difficulty>`.
- 29 store tests at seam 2, 8 component tests, 10 browser tests including a keyboard-only solve of the whole puzzle and axe on the board page.

Three calls the ticket left open:

- Focus entering the grid selects its current cell. Without it the first arrow press was spent selecting instead of moving.
- Moving the selection no longer clears the status line, so the last grid event stays readable.
- While auto-candidates is on, annotation edits are blocked and the status line says why. Letting both run would make "restores them exactly" meaningless.

One criterion stays open: hint requests cannot be kept out of history until hints exist, which is ticket [27](27-teaching-hints.md). Toggles and selection are covered.

One bug the tests could not catch: `event.key` carries the shifted character, so Shift+4 is `"$"` on a US layout and never matched a digit. Playwright's `press("Shift+4")` reports `"4"`, which a real keyboard never sends. The handler reads `event.code` now, and `e2e/board.spec.ts` dispatches the event a browser actually produces.

## Comments

### Amendment 2026-09-12: the panel's preferences move to settings

Peer wash, same-digit wash, conflict marking, and auto-candidates became
settings. See the table in [22](22-settings-and-shortcut-sheet.md).

This slice built them before that decision, so the board it ships is provisional
in three ways. Ticket 22 finishes the move:

- The panel still carries the auto-candidates toggle. Ticket 22 removes it and
  drives the state from the setting, default off.
- Peer wash is on with no way to turn it off. Ticket 22 makes it a setting,
  default off.
- Same-digit wash and conflict marking are on with no way to turn them off.
  Ticket 22 makes them settings, both default on.

The store already reads its highlight inputs per render, so ticket 22 changes
where the flags come from and not how the board draws.

