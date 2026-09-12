# Dataset pipeline and one Easy pool

Status: ready-for-agent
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

- [ ] A repo script generates and grades puzzles and writes a pool module
- [ ] The checked-in Easy pool holds 500 records with givens, solution, difficulty, hardest technique, and id
- [ ] The pool module loads by dynamic import, not by static import from a shared entry point
- [ ] The gate rejects a puzzle with more than one solution
- [ ] The gate rejects a puzzle the ladder cannot solve without guessing
- [ ] The gate rejects a puzzle that does not require its difficulty's criterion
- [ ] Tests feed the gate a puzzle failing each of the three rules and assert rejection
- [ ] CI does not re-grade the checked-in dataset

## Blocked by

- [17](17-engine-ladder-tier-1.md)
