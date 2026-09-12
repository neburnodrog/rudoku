# Board accessibility

Type: grilling
Status: resolved (2026-09-11)
Assignee: neburnodrog
Blocked by: none

## Question

Make the decided Workbench board direction ([Board UI prototype](04-board-ui-prototype.md)) accessible. Decide:

- Screen reader semantics for the 9x9 grid: roles, cell labels (row, column, value, pencil marks), and how selection and placement are announced.
- Colorblind-safe highlighting: the direction leans on washes (peer, same-digit amber, conflict red). Decide the non-color channel for each state, such as shape, outline, or pattern.
- Whether hint and conflict states also need a text surface, and where it lives.
- Minimum touch target and focus-visible standards the production board commits to.

## Answer

Decided with the user on 2026-09-11.

- Ambition: the board is fully screen-reader playable and the app commits to WCAG 2.2 AA. A screen reader user can select cells, place digits and annotations, hear conflicts and hints, and finish a puzzle.
- Grid semantics: `role=grid` with 9 rows of gridcells and a roving tabindex on the selected cell. A cell's accessible label carries row, column, value or "empty", given/entry status, annotations, and conflict state. A polite `aria-live` region announces placements, erasures, conflicts, and hint stage reveals.
- Status line: one reusable line in the Workbench panel shows the latest board event as text, such as a conflict description or the current hint stage. The same string feeds the live region, so sighted players and screen reader players read one source.
- Colorblind mode: a settings toggle, stored with the other local settings. On, conflict digits gain an underline mark, same-digit matches gain a ring, and the hint house glow gains a dashed border; the hint anatomy keeps its rings and strikethroughs. The peer wash stays color-only in both states. Off is the current wash-only design. No palette swap.
- Touch targets: every panel control (digit pad, mode switch, erase, hint) hits 44x44 CSS px. Board cells are exempt as a contiguous grid and go as large as the viewport allows; the digit pad is the guaranteed-size input path.
- Focus: a 2px accent outline with 2px offset on every focusable element, never suppressed.
- Motion: the board honors `prefers-reduced-motion`. With the OS setting on, glows and overlays appear instantly with no pulse or draw-in. No in-app motion toggle.
