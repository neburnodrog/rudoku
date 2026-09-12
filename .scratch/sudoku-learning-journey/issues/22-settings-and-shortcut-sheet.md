# Settings panel and shortcut sheet

Status: ready-for-agent
Type: task
Blocked by: 21

## Parent

[spec.md](../spec.md)

## What to build

The settings surface and the key binding dialog, both persisted.

Settings: mistake feedback that flags wrong digits immediately (off by default), timer visibility, and colorblind mode (off by default). Settings live in a thin store separate from the board store and persist through the storage module.

Colorblind mode adds non-color marks to the informative board states. Conflict digits gain an underline, same-digit matches gain a ring, and the hint house glow gains a dashed border. The peer wash stays color-only in both states. There is no palette swap.

The shortcut sheet is a dialog listing every key binding. It opens with `?` and from settings. No game key fires while it is open.

The hint house glow exists only after slice 27, so wire the colorblind class now and let that slice pick it up.

## Acceptance criteria

- [ ] Mistake feedback off by default, and on it flags a wrong digit at the moment of placement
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
