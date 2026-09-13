# Teaching hints: four stages and hint anatomy

Status: ready-for-agent
Type: task
Blocked by: 18, 23

## Parent

[spec.md](../spec.md)

## What to build

The hint that teaches. The ladder already finds the next move; this slice reveals it to the player in four steps and draws it on the board.

Four stages, one per press of the hint control or the H key.

1. A nudge.
2. The technique name with a rough locator.
3. The cells highlighted on the board.
4. The full explanation with the concrete move.

A hint never plays the move. There is no Apply button at any stage. Hints are unlimited and the counter feeds completion stats. Each hint carries its technique name and a tier chip, which later links to the lesson that teaches it.

Hint text lives in the side panel and never covers the board. The highlighted cells stay up after the explanation, so the player can make the move while looking at the pattern. The player can dismiss a hint and get a clean board back.

Hint anatomy on the board: warm house glow for where to look, teal rings on the defining cells with a heavier ring on a wing's pivot, acting candidates filled teal, eliminated candidates struck through on red, and an SVG overlay for pattern geometry.

Explanation prose follows one pattern: state what the defining cells hold, walk the implication in one or two sentences, name the elimination or placement. The strings are engine output, so test them at the engine seam.

Hint stage reveals feed the status line and the live region.

Tier 3 detectors may not exist yet when this lands. Drive the overlay off the `geometry` field so a tier 3 detection needs no new hint code.

Read `prototypes/hint-experience-prototype.html` before building.

## Acceptance criteria

- [ ] Four presses of the hint control walk nudge, name, cells, explanation
- [ ] H fires the hint anywhere on the game page
- [ ] No stage plays the move, and there is no Apply control
- [ ] Hints are unlimited and the counter appears in the completion stats
- [ ] Each hint shows the technique name and a tier chip
- [ ] Highlighted cells stay up after stage 4 until the player dismisses the hint
- [ ] Dismissing a hint clears every highlight
- [ ] Hint requests add no entry to undo history
- [ ] The board draws house glow, cause-cell rings, teal acting candidates, and struck eliminations
- [ ] Pattern geometry draws from the detection's geometry field, not from per-technique hint code
- [ ] Explanation strings are asserted at the engine seam, not through the browser
- [ ] A Playwright test asserts live region announcements on each hint stage

## Blocked by

- [18](18-board-store-and-workbench.md)
- [23](23-tier-2-detectors.md)

## Comments

### Amendment 2026-09-12: hints can be turned off

A setting turns teaching hints off, default on. With hints off the panel hides
the hint control and the H key does nothing. Ticket
[22](22-settings-and-shortcut-sheet.md) owns the setting; this slice reads it.

