# Board UI prototype

Type: prototype
Status: closed (2026-09-08)
Assignee: neburnodrog
Blocked by: none

## Question

What does the simple clean board look and feel like? Prototype a 9x9 board with digit entry, pencil marks, cell selection, keyboard and touch input, and a responsive layout. React to it with the user and record the chosen direction. The prototype is a rough asset linked from this ticket, not the production board.

## Assets

- Prototype file: [prototypes/board-ui-prototype.html](../prototypes/board-ui-prototype.html), open directly in a browser.
- Published for phone testing: https://claude.ai/code/artifact/c6bd17ed-b411-4e36-8c3d-9c241e1231c5
- Three variants, switchable via `?variant=a|b|c`, the floating pill, or the `[` and `]` keys:
  - A "Quiet": cell-first, centered board, minimal digit strip below.
  - B "Workbench": board plus sidebar with digit remaining-counts and an explicit Digit/Pencil mode switch.
  - C "Painter": digit-first, pick a digit in the bottom tray and tap cells to place it.

## Resolution

Variant B "Workbench" wins, chosen against the live prototype on 2026-09-08.

The direction:

- Board on the left, a panel on the right. The panel stacks below the board on narrow screens.
- The panel holds a segmented Digit/Pencil mode switch, a 3x3 grid of digit buttons with per-digit remaining counts, and an erase button. Placed-out digits fade.
- Cell-first input: select a cell, then a digit, by tap or keyboard. Arrows move the selection, 1-9 place, Space toggles pencil mode, Backspace erases.
- Highlighting: selected cell outlined in the accent, row/column/box peers washed, cells sharing the selected cell's digit washed in amber, conflicts marked in brick red.
- Visual language: cool paper ground, white cells, graphite ink, deep teal accent for entered digits and controls, Instrument Sans with tabular numerals. Givens bold ink, entries teal.

The prototype is direction, not production code. The production board gets rebuilt properly; variants A (Quiet) and C (Painter) are rejected but stay in the linked prototype file as the primary source.
