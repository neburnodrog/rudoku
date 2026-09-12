# The remaining 20 lessons

Status: ready-for-human
Type: task
Blocked by: 29

## Parent

[spec.md](../spec.md)

## What to build

Content for the other 20 lessons, in the shape slice 29 fixed. No new components.

Singles: hidden single.

Candidates and subsets: candidate notation, pointing pairs, claiming, naked pair, naked triple, hidden pair, hidden triple.

Patterns: quads (one combined lesson), X-Wing, Swordfish, Skyscraper, 2-String Kite, Empty Rectangle, Simple Colouring, XY-Wing, XYZ-Wing, W-Wing, Unique Rectangle type 1, BUG+1.

Per-lesson contract: two worked examples, one minimal canonical position and one realistic mid-solve position, and five practice puzzles. Hidden single is tier 1 and carries one worked example.

Candidate notation is the one exception. It is an explainer with no worked example and no practice set, it is never done, and it does not count toward chapter progress. It sits before the subset lessons, because those lessons depend on its notation.

Slug exceptions, fixed once published: `quads`, `2-string-kite`, `simple-colouring`, `unique-rectangle`, `bug-plus-one`. Stored progress keys off slugs, so a later slug change orphans a player's lesson progress.

Prose is original, plain, second person, no cheer. sudokuwiki.org is a specification source only. Never copy its prose.

This slice is HITL: a human edits the drafted prose before it ships.

## Acceptance criteria

- [ ] 20 lesson MDX files exist, one per technique, in curriculum order
- [ ] Every lesson except candidate notation has two worked examples, or one for hidden single
- [ ] Every lesson except candidate notation has five practice puzzles requiring that technique
- [ ] Candidate notation has no worked example, no practice set, and never shows done
- [ ] Candidate notation sits before the subset lessons in the index
- [ ] The slug exceptions match the list above
- [ ] Previous and next links walk the full curriculum in both directions
- [ ] A next-lesson link appears after a lesson is done
- [ ] Worked example step data is asserted at the engine seam
- [ ] A human edited every lesson's prose

## Blocked by

- [29](29-lesson-infrastructure-and-first-lesson.md)
