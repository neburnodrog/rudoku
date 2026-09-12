# Full dataset: all three pools

Status: ready-for-agent
Type: task
Blocked by: 19, 25

## Parent

[spec.md](../spec.md)

## What to build

One generation run across every pool, now that the ladder is complete.

Three disjoint pools. No puzzle appears in two of them.

- Free play: 500 puzzles per difficulty, four difficulties. Easy already exists from slice 19 and is regenerated with the rest.
- Daily: an ordered pool of 730 Hard puzzles.
- Practice: 5 puzzles per lesson technique, keyed by technique id, each with hardest required technique equal to the lesson's technique.

Difficulty criteria: Easy is naked singles only, Medium requires a hidden single, Hard requires at least one tier 2 subset, Expert requires at least one tier 3 pattern.

Each pool and difficulty ships as its own module, loaded by dynamic import when the player enters that mode.

The daily pool holds 730 puzzles, so year three replays year one. Top the pool up before that date rather than changing the index formula, because changing the formula reshuffles every future date.

## Acceptance criteria

- [ ] 2000 free play puzzles ship as four modules of 500
- [ ] 730 Hard daily puzzles ship as an ordered module
- [ ] 5 practice puzzles ship per lesson technique, keyed by technique id
- [ ] The three pools share no puzzle
- [ ] Every record carries givens, solution, difficulty, hardest technique, and id
- [ ] Every puzzle passed the uniqueness, ladder-solvability, and difficulty-criterion gate
- [ ] Each pool loads by dynamic import
- [ ] All four `/play` routes serve real puzzles
- [ ] The dataset is checked in and deploys do not regenerate it

## Blocked by

- [19](19-dataset-pipeline-and-easy-pool.md)
- [25](25-tier-3-wings-and-uniqueness.md)
