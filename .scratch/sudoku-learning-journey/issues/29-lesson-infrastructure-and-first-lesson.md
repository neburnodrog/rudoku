# Lesson infrastructure and one full lesson

Status: ready-for-human
Type: task
Blocked by: 21, 26, 27

## Parent

[spec.md](../spec.md)

## What to build

The whole lesson machine, proven on one lesson. Naked single is the lesson: it is the first on the ladder and folds full house in.

This slice is HITL. It fixes the prose voice that 20 more lessons copy, so a human reads the draft before slice 30 starts.

Routes:

- `/lessons` one index listing every lesson grouped by chapter, with anchors `#singles`, `#subsets`, `#patterns`. Chapters get no routes.
- `/lessons/<slug>` flat, chapter never in the URL.
- `/lessons/<slug>/practice/<n>` for n from 1 to 5.

A lesson is one .mdx file: prose in Markdown, worked-example steppers and the practice set as embedded components. Worked-example step data lives in colocated TS or JSON next to the MDX. Lesson pages build statically at build time.

A worked example is a demonstration stepper with Next and Back. It reuses the hint anatomy from slice 27, so a player recognizes the pattern when a hint shows it later. The board takes no free input, there is no autoplay, and no move is required. Tier 1 lessons carry one worked example; every other lesson carries two, one minimal canonical position and one realistic mid-solve position.

A practice puzzle is a full puzzle in the free-play Workbench plus a chip naming the target technique. All five are open from the start. Hints work. The next-puzzle CTA targets the first unsolved one. A replay keeps the best time and lowest hint count.

Done means at least one practice puzzle solved. It is derived from stored solved ids, never stored. A hint-assisted solve counts. Per-puzzle checkmarks show on all five.

Every lesson page carries previous and next links in curriculum order.

The index lists all 21 lessons even though only one has content, so slice 30 fills in files rather than changing the index.

Prose is original, plain, second person, and carries no gamified cheer. Never copy prose from sudokuwiki.org.

## Acceptance criteria

- [ ] `/lessons` lists all 21 lessons grouped into the three chapters with working anchors
- [ ] `/lessons/naked-single` renders prose, a worked example stepper, and a practice set of five
- [ ] The worked example steps forward and back at the player's pace, with no autoplay
- [ ] The worked example board rejects player input
- [ ] The worked example uses the same highlighting as free play hints
- [ ] Practice puzzles play in the free-play Workbench with a chip naming the target technique
- [ ] All five practice puzzles are open from the start and none unlocks another
- [ ] Hints work inside a practice puzzle and a hint-assisted solve counts as solved
- [ ] The lesson shows done once one practice puzzle is solved, derived from stored solved ids
- [ ] Per-puzzle checkmarks show on all five
- [ ] A replay keeps the best time and lowest hint count
- [ ] Previous and next links appear on the lesson page
- [ ] `/lessons/naked-single/practice/3` is a working deep link
- [ ] Slugs are lowercase kebab-case of the technique name
- [ ] A Playwright journey solves a practice puzzle and asserts the lesson shows done
- [ ] A Playwright accessibility check passes on the lessons index and the lesson page
- [ ] A human reviewed the prose voice before this closes

## Blocked by

- [21](21-progress-storage-and-snapshots.md)
- [26](26-full-dataset.md)
- [27](27-teaching-hints.md)
