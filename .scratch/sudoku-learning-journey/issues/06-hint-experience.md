# Hint experience

Type: prototype
Status: resolved (2026-09-09)
Assignee: neburnodrog
Blocked by: 04

## Question

How does a teaching hint look and behave in free play? Settle these against a prototype built on the [Board UI prototype](04-board-ui-prototype.md) direction:

- Staged reveal: nudge first, then technique name, then highlighted cells, then the full explanation?
- Does a hint ever apply itself to the board?
- Are hints limited, or always available?
- Where does the explanation text live on screen without crowding the board?

Consult the [Technique ladder](02-technique-ladder.md) findings if resolved. The hint anatomy has to fit real advanced techniques, not just singles.

## Assets

- Prototype file: [prototypes/hint-experience-prototype.html](../prototypes/hint-experience-prototype.html), open directly in a browser.
- Published for phone testing: https://claude.ai/code/artifact/ff8f8f53-c09d-4ede-8485-f9762e505609
- Three variants, switchable via `?variant=a|b|c`, the floating pill, or the `[` and `]` keys:
  - A "Coach panel": the hint lives in the Workbench side panel; each press of Hint reveals one more of four stages (nudge, technique, cells, full explanation); the final stage offers an Apply button. Unlimited hints with a usage counter.
  - B "Spotlight": the board is the stage; a card docks under it with a four-dot stepper and Back/Reveal controls, and the board dims to the relevant cells from stage two on. The hint never applies itself; the last step says "make the move yourself".
  - C "Whisper ladder": minimal spoilers; press one glows the region with no text, press two names the technique in a one-line banner, press three slides up a full-explanation drawer with Apply. Full reveals cost one of three hint tokens.
- Six real technique examples cycle via the top strip or the `,` and `.` keys: naked single, hidden single, naked pair, pointing pair, X-Wing (rectangle overlay), XY-Wing (pivot-to-pincer chain lines). All mined from one genuine puzzle so every highlight and elimination is real.

## Answer

Chosen against the live prototype on 2026-09-09. Variant A "Coach panel" wins for placement, with variant B's stance on agency.

- Hints live in the Workbench side panel, below the digit pad. The board never gets covered by hint chrome.
- Staged reveal in four stages, one per press of the Hint button: a nudge, the technique name with a rough locator, the highlighted cells on the board, then the full explanation with the concrete move.
- A hint never applies itself. There is no Apply button; the final stage names the move and leaves the highlights up until the player makes it. Rejected the prototype's Apply button in favour of variant B's "your move" stance.
- Hints are unlimited, with a usage counter that feeds the completion stats.
- Hint anatomy, proven against six real techniques up to X-Wing and XY-Wing: a warm house glow for "where to look", teal-ringed defining cells, the acting candidates filled teal, eliminated candidates struck through on red, and an SVG overlay for pattern geometry (rectangle for fish, pivot-to-pincer lines for wings). The pivot gets a heavier ring than the pincers.
- Explanation text pattern: state what the defining cells hold, walk the implication in one or two sentences, name the elimination or placement. Each hint carries its technique name and tier chip, linking the free-play hint back to the curriculum ladder.
