# Dataset pipeline and one Easy pool

Status: resolved
Type: task
Blocked by: 17

## Parent

[spec.md](../spec.md)

## What to build

The offline generate-and-grade script and its first output, so the next slice has real puzzles.

The pipeline lives in the repo and runs by hand. Its output dataset is checked in. Deploys never regenerate it, so the daily puzzle cannot shift under a redeploy and dataset changes show up in review.

The pipeline gates every puzzle before writing it. A puzzle ships only if it has a unique solution, is solvable start to finish by the detector ladder with no guessing, and genuinely requires its difficulty's criterion. Easy means solvable with naked singles only.

This slice produces one pool: 500 Easy free-play puzzles. Each record carries givens, solution, difficulty, hardest technique, and id. The pool ships as its own module, loaded by dynamic import, so lesson readers never download puzzles.

The gate is code, so test it at the engine seam.

## Acceptance criteria

- [x] A repo script generates and grades puzzles and writes a pool module
- [x] The checked-in Easy pool holds 500 records with givens, solution, difficulty, hardest technique, and id
- [x] The pool module loads by dynamic import, not by static import from a shared entry point
- [x] The gate rejects a puzzle with more than one solution
- [x] The gate rejects a puzzle the ladder cannot solve without guessing
- [x] The gate rejects a puzzle that does not require its difficulty's criterion
- [x] Tests feed the gate a puzzle failing each of the three rules and assert rejection
- [x] CI does not re-grade the checked-in dataset

## Blocked by

- [17](17-engine-ladder-tier-1.md)

## Result

Done on 2026-09-16.

- `src/engine/gate.ts` holds the gate. It takes a board and a target difficulty
  and returns either the solution and the hardest technique, or one of
  `no-solution`, `not-unique`, `not-ladder-solvable`, `wrong-difficulty`.
  `src/engine/gate.test.ts` covers all five outcomes at seam 1, one fixture
  board per rejection rule. The gate stays off `src/engine/index.ts`, because it
  brute-force solves and only the offline pipeline should call it.
- `scripts/generate-pool.ts` runs by hand as `pnpm dataset:generate
  --difficulty easy --count 500`. It draws candidates from sudoku-core, gates
  every one, dedupes on givens, and writes the pool module. `--seed` picks the
  sudoku-core difficulty the candidates come from, because sudoku-core's own
  rating does not decide what ships.
- `src/data/pools/free-play-easy.ts` holds the 500 checked-in Easy records.
  `src/data/pools.ts` loads it by dynamic import and throws a named error for a
  difficulty with no pool yet.
- `src/data/pools.test.ts` asserts record shape only: 500 records, unique ids,
  81-character givens and solutions, difficulty and hardest technique. It never
  solves a record, so CI does not re-grade the dataset.

Two calls the ticket left open:

- The script runs through `tsx`, added as a dev dependency. Node's own type
  stripping needs `.ts` in every import specifier, which the engine does not
  use.
- An id is `<difficulty>-<first 10 hex of sha256(givens)>`, so a rerun that
  finds the same board reuses its id and stored progress survives a
  regeneration. The script throws on a digest collision rather than writing two
  records under one id.

Generation yield for Easy was 500 accepted from 500 candidates in 47 seconds,
so the seed mapping needs no tuning at this difficulty. Ticket 26 picks seeds
for Medium, Hard, and Expert.

Two review findings left open on purpose:

- A free-play player downloads the whole 132 KB pool module, all 500 solutions
  included, to play one puzzle. Chunking the pool or serving records from a
  route would change what the spec's dataset section decided, so it belongs in
  a ticket of its own, not here.
- sudoku-core's easy generator uses a fixed clue count, so all 500 puzzles have
  38 givens and all 500 grade as `naked-single`. The pool has no ramp inside
  Easy. Nothing in the spec asks for one.
