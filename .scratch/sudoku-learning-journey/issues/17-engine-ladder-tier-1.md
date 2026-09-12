# Engine ladder with tier 1 detectors

Status: resolved
Type: task
Blocked by: none

## Parent

[spec.md](../spec.md)

## What to build

The engine entry point and the first three detectors, so every later slice has one place to ask "what is the next move on this board".

The ladder walks detectors in tier order and returns the first detection, or nothing when no detector fires. Grading solves a board by repeatedly applying the ladder and reports the hardest technique used. Both are synchronous pure functions on the main thread.

Tier 1 detectors: full house, naked single, hidden single.

The detection shape is fixed by the hint prototype. It came out of a prototype and encodes what a teaching hint needs, so treat it as the contract:

```ts
type Detection = {
  technique: TechniqueId
  tier: 1 | 2 | 3
  houses: HouseRef[]        // where to look, drives the warm glow
  causeCells: CellRef[]     // the defining cells, teal ring
  causeCandidates: Candidate[]
  placements: Placement[]   // at most one for tier 1
  eliminations: Candidate[] // struck red
  geometry?: PatternGeometry // rectangle for fish, pivot-to-pincer for wings
}
```

Adopt sudoku-core pinned at 3.0.3 for brute solving and uniqueness checks. Do not use its technique steps: they name affected cells but not cause cells, and a teaching hint needs cause cells.

Every detector sits behind one interface so a tier 4 detector later adds a file and changes no existing test.

## Acceptance criteria

- [x] The ladder is the only engine export a caller needs to find the next move on a board
- [x] Grading reports the hardest technique a board requires
- [x] Full house, naked single, and hidden single each return a complete detection
- [x] Tests call the ladder, never an individual detector
- [x] Per technique: one board where the ladder finds it first with the full detection asserted
- [x] Per technique: one near-miss board where the pattern almost holds and the ladder does not report it
- [x] A board solvable by naked singles alone grades as Easy, not as Hard
- [x] A board needing a hidden single grades as Medium
- [x] Tests build boards from a givens string and derive the rest
- [x] sudoku-core is pinned at 3.0.3

## Blocked by

None. This can start immediately.

## Result

Done on 2026-09-12.

- `findNextMove(board)` walks the detectors in tier order and returns the first `Detection`, or `null`.
- `grade(board)` solves with the ladder alone and reports the hardest technique plus the difficulty it earns.
- Full house, naked single, and hidden single each return a complete detection. Houses are scanned rows, then columns, then boxes, so a detection is deterministic.
- Every detector sits behind the `Detector` interface in `src/engine/detectors/detector.ts`.
- `findNextMove` and `grade` carry an elimination set, so tier 2 and 3 detectors that only eliminate candidates need no change to the loop.
- Tests call the ladder only. Boards come from givens strings in `src/engine/boards.fixture.ts`.

One correction to the ticket: sudoku-core 3.0.3 cannot brute solve. Its `solve` applies its own strategy list and returns "No solution for provided board!" for any board past that list, and `analyze().hasSolution` is false on the same boards. Its `isUniqueSolution` is a real backtracking solution counter and is correct. So the engine keeps sudoku-core pinned at 3.0.3 for the uniqueness check and carries its own backtracking solver in `src/engine/solver.ts`.
