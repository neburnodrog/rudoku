# Settings panel and shortcut sheet

Status: resolved
Type: task
Blocked by: 21

## Parent

[spec.md](../spec.md)

## What to build

The settings surface and the key binding dialog, both persisted.

Settings live in a thin store separate from the board store and persist through the storage module. The full list, with defaults:

| Setting | Default | Effect |
| --- | --- | --- |
| Mistake feedback | off | Flags a wrong digit at the moment of placement |
| Timer | shown | Hides the timer on the board page |
| Colorblind mode | off | Adds non-color marks to the informative board states |
| Peer wash | off | Washes the row, column, and box of the selected cell |
| Same-digit wash | on | Washes cells holding the selected cell's digit |
| Conflict marking | on | Reds a digit that repeats a peer |
| Auto-candidates | off | Fills and maintains every cell's candidates |
| Teaching hints | on | Off hides the hint control and makes the H key do nothing |

The last five come from an amendment on 2026-09-12: they were board behavior or a panel toggle, and they are player preferences, so they moved here. See the Comments on [03](03-free-play-experience.md) and [04](04-board-ui-prototype.md).

Auto-candidates keeps its per-puzzle guarantee: switching it off restores the player's manual annotations exactly as they stood before it went on. Only the control moved, not the rule. The panel from ticket [18](18-board-store-and-workbench.md) loses its auto-candidates toggle when this slice lands.

With peer wash off, the selected cell shows its accent outline and nothing else washes.

Colorblind mode adds non-color marks to the informative board states. Conflict digits gain an underline, same-digit matches gain a ring, and the hint house glow gains a dashed border. The peer wash stays color-only in both states. There is no palette swap.

The shortcut sheet is a dialog listing every key binding. It opens with `?` and from settings. No game key fires while it is open.

The hint house glow exists only after slice 27, so wire the colorblind class now and let that slice pick it up.

## Acceptance criteria

- [x] Every setting in the table above has its stated default on a first visit
- [x] Mistake feedback off by default, and on it flags a wrong digit at the moment of placement
- [x] Peer wash off by default, and the selected cell still shows its accent outline
- [x] Turning peer wash on washes the selected cell's row, column, and box
- [x] Turning same-digit wash off leaves matching digits unwashed
- [x] Turning conflict marking off leaves a repeated digit unreddened, and the status line still names the conflict
- [x] Auto-candidates is reachable only from settings, and the panel has no auto-candidates toggle
- [x] Switching auto-candidates off restores the player's manual annotations exactly
- [ ] With hints off the panel hides the hint control and the H key does nothing (no hint control exists yet: slice 27)
- [x] Hiding the timer removes it from the board page and the setting persists across a reload
- [x] Colorblind mode adds an underline to conflicts and a ring to same-digit matches
- [x] The peer wash is unchanged in colorblind mode
- [x] `?` opens the shortcut sheet from the game page
- [x] Settings links to the shortcut sheet
- [x] No game key fires while the dialog is open
- [x] A Playwright test opens and closes the shortcut sheet and asserts focus returns to the opener
- [x] Settings survive a reload

## Blocked by

- [21](21-progress-storage-and-snapshots.md)

## Answer

Done. `pnpm lint`, `pnpm typecheck`, 163 unit tests, and 30 Playwright tests
pass.

What landed:

- `Settings` in `src/store/progress.ts` is the full table. It stores partially:
  a key the document never wrote reads as its default, so a new setting needs no
  migration and the version stays at 2. `settingsOf` coerces every field, so a
  hand-edited string reads as the default rather than as something truthy.
- `src/store/use-settings.ts` is the thin settings store the spec asks for. It
  reads the same document as everything else through `useProgress`, so there is
  one source of truth and a write from the dialog reaches the board on the next
  render. `setSetting` is the only writer.
- The gear sits in the board page header, right of the title, settled with the
  user. The panel list is closed by the spec, so no preference joined it and the
  auto-candidates toggle left it.
- `src/components/modal.tsx` wraps a native `<dialog>`, so the focus trap,
  Escape, and the return of focus to the opener are the browser's work. The
  sheet opens over the settings dialog rather than replacing it, which is what
  hands focus back to the link that opened it. `modalIsOpen` reads
  `dialog[open]`, and the board's key handler stands down while it is true.
- The locked key map lives once, in `src/config/shortcuts.ts`, and the sheet is
  its only reader.

Calls the ticket left open:

- Teaching hints is the one acceptance box still unchecked. The setting exists,
  persists, and has its row in the dialog, but there is no hint control to hide
  and no H key to stop until slice 27, which reads `settings.hints`.
- Auto-candidates stays a board-store transition with a settings control in
  front of it: the transition is what stashes the player's annotations and hands
  them back, and loading a puzzle starts it off, so the Workbench follows the
  setting back on. Only the control moved, as the ticket required.
- Conflict marking gates the class, never the state. The cell still names the
  conflict in its accessible name and the status line still reports it, so
  turning the red off costs the color and nothing else.
- Ctrl+Home and Ctrl+End now jump to the first and last cell of the grid. Ticket
  13 locked them and slice 18 shipped only the row-edge pair, so the sheet would
  have listed a binding that did nothing.
- The gear is the first tabbable element on the board page, so one Tab no longer
  reaches the grid. `focusGrid` in `e2e/pool.ts` tabs until a cell has focus
  rather than counting presses, which is what keeps the next header control from
  breaking every journey.
- jsdom 28 ships `<dialog>` without `showModal`, so `vitest.setup.ts` stands in
  for it by moving the `open` attribute. The focus trap and the backdrop are the
  browser's, and `e2e/settings.spec.ts` covers them.
