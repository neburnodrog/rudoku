# Settings panel and shortcut sheet

Status: ready-for-agent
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

- [ ] Every setting in the table above has its stated default on a first visit
- [ ] Mistake feedback off by default, and on it flags a wrong digit at the moment of placement
- [ ] Peer wash off by default, and the selected cell still shows its accent outline
- [ ] Turning peer wash on washes the selected cell's row, column, and box
- [ ] Turning same-digit wash off leaves matching digits unwashed
- [ ] Turning conflict marking off leaves a repeated digit unreddened, and the status line still names the conflict
- [ ] Auto-candidates is reachable only from settings, and the panel has no auto-candidates toggle
- [ ] Switching auto-candidates off restores the player's manual annotations exactly
- [ ] With hints off the panel hides the hint control and the H key does nothing
- [ ] Hiding the timer removes it from the board page and the setting persists across a reload
- [ ] Colorblind mode adds an underline to conflicts and a ring to same-digit matches
- [ ] The peer wash is unchanged in colorblind mode
- [ ] `?` opens the shortcut sheet from the game page
- [ ] Settings links to the shortcut sheet
- [ ] No game key fires while the dialog is open
- [ ] A Playwright test opens and closes the shortcut sheet and asserts focus returns to the opener
- [ ] Settings survive a reload

## Blocked by

- [21](21-progress-storage-and-snapshots.md)
