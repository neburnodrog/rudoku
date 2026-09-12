# Board store and Workbench board

Status: ready-for-human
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

- [ ] A hardcoded puzzle is solvable end to end with mouse, touch, or keyboard
- [ ] Selected cell is outlined in the accent, peers washed, same-digit matches washed amber, conflicts in brick red
- [ ] Givens render bold ink, entries teal
- [ ] Digit buttons show remaining counts and fade when a digit is placed out
- [ ] Store action tests cover entry placement, annotation toggling, and Shift inversion
- [ ] Store action tests cover erase precedence of entry over annotations
- [ ] Store action tests cover the given collision, the entry collision in annotation state, and the no-op repeat digit
- [ ] Store action tests cover undo and redo across every edit kind, and the forward-history discard on a new edit
- [ ] Store action tests cover auto-candidates on and off restoring manual annotations
- [ ] Store action tests assert toggles and hint requests stay out of history
- [ ] A Playwright test solves a short puzzle with the keyboard alone
- [ ] A Playwright test asserts roving tabindex movement and live region announcements on placement and conflict
- [ ] Every panel control measures at least 44 by 44 CSS pixels
- [ ] The board honors prefers-reduced-motion with no in-app motion toggle

## Blocked by

- [16](16-app-skeleton-and-landing-page.md)
