# Free play routes end to end

Status: ready-for-agent
Type: task
Blocked by: 18, 19

## Parent

[spec.md](../spec.md)

## What to build

Free play as a real mode. The board from slice 18 now serves puzzles from the pool, on routes, with a timer and a completion screen.

Routes: `/play/easy`, `/play/medium`, `/play/hard`, `/play/expert`. `/play` redirects to the last played difficulty, or easy. Only the Easy pool exists at this point, so the other three routes render the page and report an empty pool rather than crashing.

Ordering picks at random from the difficulty's pool minus locally solved ids. When none remain, the solved set for that difficulty resets and the pool recycles.

A running timer counts the solve. On solve, a stats panel shows time, difficulty, and hints used, with a one-tap next puzzle at the same difficulty.

A check-board action reports whether the player is still on track, on demand. Mistake feedback that flags wrong digits immediately is off by default and reads its value from settings, even though the settings panel lands later.

Solved ids and per-solve stats go through a storage module. The full versioned document and its migrations land in slice 21, so keep the reads and writes behind one module now.

## Acceptance criteria

- [ ] Four difficulty routes render the Workbench with a puzzle from that pool
- [ ] `/play` redirects to the last played difficulty, or easy on a first visit
- [ ] A served puzzle is never one the player already solved, until the pool exhausts
- [ ] An exhausted pool resets its solved set and recycles rather than stopping
- [ ] The timer runs during the solve and stops on completion
- [ ] The completion panel shows time, difficulty, and hints used
- [ ] Next puzzle serves a new grid at the same difficulty without navigation
- [ ] Check board reports on-track state only when the player asks
- [ ] Mistake feedback is off by default
- [ ] Tests cover unseen-then-recycle selection at the store seam
- [ ] A Playwright journey solves one free-play puzzle end to end

## Blocked by

- [18](18-board-store-and-workbench.md)
- [19](19-dataset-pipeline-and-easy-pool.md)
