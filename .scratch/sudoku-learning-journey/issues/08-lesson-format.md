# Lesson format

Type: grilling
Status: resolved (2026-09-10)
Assignee: neburnodrog
Blocked by: 04

## Question

The anatomy of a lesson. Decide:

- Static explanation, interactive worked example on a live board, or both?
- How a practice set works: how many puzzles, and must each one require the lesson's technique?
- What "done with a lesson" means without mastery gating, and what gets recorded in local progress.

## Answer

Decided with the user on 2026-09-10. The [Curriculum plan](07-curriculum-plan.md) fixed the counts (two worked examples, five practice puzzles per lesson); this ticket fixes the mechanics.

### Page shape

One scrolling page per lesson: explanation prose, then the two worked examples embedded as boards, then the practice set list. Nothing is sequenced; the player scrolls and picks freely.

### Worked example

A demonstration stepper. Next/Back walks staged reveals that reuse the hint anatomy from the [Hint experience](06-hint-experience.md): warm house glow, teal-ringed defining cells, struck red eliminations, SVG pattern overlays. The example board takes no free input. No autoplay, no required move from the player.

### Practice set

- Each practice puzzle is a full puzzle, solved start to finish in the normal Workbench. The environment is identical to free play (unlimited teaching hints with counter, hideable timer, mistake feedback off by default, unlimited undo) plus a chip naming the lesson's target technique.
- All five puzzles are open from the start. The next-puzzle CTA targets the first unsolved one. Any puzzle can be replayed; the stored record keeps the best time and lowest hint count.
- A hint-assisted solve counts as solved. The stats record hints used; the checkmark carries no asterisk.

### Done and progress

- A lesson is done when at least one of its practice puzzles is solved. Per-puzzle checkmarks still track all five.
- Local progress stores, per lesson, the set of solved practice puzzle ids with per-solve stats (time, hints) reusing the free-play record. Done is derived, never stored. Example viewing is not tracked.
- The candidate notation explainer and the epilogue page are never marked done and do not count toward chapter progress.
- After a practice solve: the free-play stats card, with CTAs for the next unsolved practice puzzle and back to the lesson. A done lesson shows a next-lesson CTA.
