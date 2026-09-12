# Library survey: sudoku engines for JS and TS

Survey date: 2026-09-06. Sources: the npm registry API, GitHub repos, published dist files on jsDelivr, docs.rs and crates.io, and project sites. Each claim names its source. The app is client-side Next.js/TypeScript; the engine may run in a web worker.

The app needs three engine roles:

1. A logical step-by-step solver that reports the human technique at each step, with cells and candidates. This powers teaching hints.
2. A puzzle generator.
3. A difficulty or technique rater that grades a puzzle by the hardest technique it requires.

## Step-explaining solvers and hint engines

### sudoku-core (npm)

- License: MIT (npm registry and package.json).
- Latest release: 3.0.3, published 2024-06-14; the repo's last push is the same day (GitHub API). 110 stars, about 1,067 downloads/week. Dormant for two years but stable, zero dependencies.
- Techniques, verbatim from the published dist (jsDelivr, sudoku-core@3.0.3): Open Singles, Visual Elimination, Single Candidate, Naked Pair, Pointing Elimination, Hidden Pair, Naked Triplet, Hidden Triplet, Naked Quadruple, Hidden Quadruple. No fish, wings or chains. Caveat: on the current main branch the triplet and quadruple strategies are commented out in src/sudoku.ts, so pin 3.0.3. It is a TypeScript rework of pocketjoso's sudokuJS.
- Explains steps: partly. `solve()` and `hint()` return steps of `{strategy, updates: [{index, filledValue, eliminatedCandidate}], type}` (src/types.ts). A step names only the affected cells, not the cause cells, so it cannot say "these two cells form the naked pair". `analyze()` returns `hasSolution`, `hasUniqueSolution`, `usedStrategies` with frequencies, a level (easy, medium, hard, expert, master) and a score, so it rates by techniques used, on a shallow scale.
- Also generates: `generate(difficulty)` for the five levels.
- Browser and worker: pure TS, ESM and CJS builds, no DOM or Node APIs. Worker safe.
- Size: 123 KB unpacked on npm; the README claims 3.2 KB gzipped.
- Source: https://github.com/komeilmehranfar/sudoku-core

### sudokuru (npm)

- License: the npm registry says GPL-3.0 for the published package; the GitHub repo says AGPL-3.0. Strong copyleft either way; confirm before adopting.
- Latest release: 3.4.0, published 2025-07-24; repo pushed 2026-08-01, with a v4 rewrite in progress (README). About 80 downloads/week.
- Techniques, verbatim StrategyEnum from Generator/Sudoku.ts: obvious (naked) and hidden singles, pairs, triplets up through octuplets, pointing pairs and triplets. No fish, wings or chains.
- Explains steps: yes, with the best teaching payload surveyed. `getHint()` returns strategy, cause cells (the cells that form the pattern), groups, placements, removals, and prose `info` and `action` strings. `getPuzzleData()` returns a numeric difficulty and which strategies solving required. The npm API rates and hints on a supplied board; it does not generate puzzles.
- Browser and worker: TypeScript with types, but CJS-only build, so it needs a bundler.
- Size: 681 KB unpacked on npm.
- Source: https://github.com/Sudokuru/Sudokuru

### gil/HoDoKu-ts (GitHub, not on npm)

- License: GPL-3.0-or-later. The README states it derives from HoDoKu (c) 2008-2012 Bernhard Hobiger, so GPL is unavoidable.
- State: created 2026-06, last push 2026-08-24, 0 stars, single author, self-labeled experimental. `hodoku-ts` returns 404 on the npm registry, so you consume it from source.
- Techniques, per its README: the full HoDoKu ladder. Singles, subsets, intersections, wings, single-digit patterns, uniqueness (UR 1-6, BUG+1), coloring, all fish variants (basic, finned, sashimi, franken, mutant, sizes 2-7, kraken), X-chains, XY-chains, remote pairs, nice loops, AIC, ALS techniques, Sue de Coq, templates, forcing chains and nets.
- Explains steps: yes. `hint()` returns `{technique, name, difficulty, score, placements, eliminations, explanation}`. Also `generate({difficulty})`, `rate()`, `countSolutions()`. Rating uses HoDoKu's summed technique scores. The README claims 2,226 regression tests against HoDoKu's reglib; unverified by us.
- Browser and worker: pure TS, zero runtime dependencies, ESM and CJS builds. Repo is 336 KB.
- Source: https://github.com/gil/HoDoKu-ts

### rustoku (Rust, MIT)

- License: MIT (GitHub API).
- State: very active; repo pushed 2026-09-06, 35 stars; rustoku-lib 0.15.0 on crates.io, published 2026-07-27.
- Techniques, from the TechniqueFlags docs on docs.rs: naked and hidden singles, pairs, triples, quads, locked candidates, X-wing, swordfish, jellyfish, skyscraper, W-wing, XY-wing, XYZ-wing, alternating inference chains, grouped into easy, medium, hard, expert tiers.
- Explains steps: yes. `SolvePath` steps carry row, col, value, technique flags, a candidates-eliminated bitmask, and a 0-10 difficulty point per step (docs.rs SolveStep). Related cells arrive as a count, not a list, so cause cells are thinner than lisudoku's or sudokuru's.
- Also generates and rates: `BoardGenerator`, `generate_board_by_difficulty`, per-step difficulty points.
- Browser and worker: the README advertises a rustoku-wasm crate and a bindings module, but `rustoku-wasm` returns 404 on the npm registry, so we would run wasm-pack and write the worker glue ourselves.
- Size: no published wasm artifact to measure.
- Source: https://github.com/huangsam/rustoku, https://docs.rs/rustoku-lib

### lisudoku-solver (Rust compiled to WASM, on npm)

- License: AGPL-3.0 (GitHub API and npm).
- State: active; repo pushed 2026-09-03, npm lisudoku-solver 0.1.33 published 2026-08-31. The production engine behind lisudoku.xyz, consumed by its React frontend.
- Techniques, from the file-per-technique source tree: naked and hidden singles, locked candidates, naked and hidden sets, X-wing, XY-wing, turbot fish, empty rectangles, common peer elimination, Nishio forcing chains, plus rules for 14 sudoku variants.
- Explains steps: yes, full. `SolutionStep` carries rule, cells, values, areas and affected cells (src/types/results.rs). A separate brute solver returns solution counts for uniqueness checks.
- Gaps: no generator and no formal difficulty grade; rules are only informally grouped in comments.
- Browser and worker: prebuilt wasm on npm, about 650 KB tarball. The only drop-in WASM step engine surveyed.
- Source: https://github.com/lisudoku/lisudoku_solver

### Emerentius/sudoku (Rust crate)

- License: AGPL-3.0 (GitHub and crates.io).
- State: dormant; 0.8.0 published 2023-12-04, no pushes since.
- Techniques, from the Strategy enum on docs.rs: naked and hidden singles, locked candidates, naked and hidden pairs, triples, quads, X-wing, swordfish, jellyfish, XY-wing, XYZ-wing, mutant swordfish and jellyfish, avoidable rectangles. No chains or coloring; the README calls extending the strategy solver future work.
- Explains steps: yes, with the best-typed deduction model surveyed (Deduction variants carry digits, houses, positions and conflicts). But AGPL, dormant, no published wasm package.
- Source: https://github.com/Emerentius/sudoku

### hodoku-difficulty-rating-ts (npm)

- License: GPL-3.0-only, a partial port of HoDoKu.
- State: archived 2026-05-08, same day as its last release 0.2.1. The README says development has stopped.
- Rater only: `rate()` returns `{solved, difficulty, score}` on HoDoKu's bands (easy to 800, medium 1000, hard 1600, unfair 1800, extreme above). No step list, no generator. 1.9 MB unpacked. Noted and rejected.
- Source: https://github.com/starxmaker/hodoku-difficulty-rating-ts

### sudokuJS (pocketjoso)

- License: MIT (README). Not on npm; last push 2016-12-03; requires jQuery and couples to a DOM widget. Same strategy list as sudoku-core, which superseded it. Skip.
- Source: https://github.com/pocketjoso/sudokuJS

### retmanski/sudoku_hints (GitHub, not on npm)

- License: MIT. JS ES module, no dependencies. 10 commits, last push 2026-06-06, 1 star; powers headscratcher.world per its README.
- Techniques: full house, naked and hidden single, pointing, claiming, naked and hidden pair, triple, quad, X-wing. Explains steps with coordinates, technique name and descriptive text. No generator, no rater. Small but a one-person hobby engine.
- Source: https://github.com/retmanski/sudoku_hints

## Generators and brute-force solvers

- sudoku-gen (npm): MIT, 1.0.2 published 2023-04-21, repo alive (pushed 2026-09-04), about 1,792 downloads/week, 31 KB unpacked. `getSudoku(difficulty)` returns puzzle, solution and one of four levels; the README does not disclose how difficulty is determined. https://github.com/petewritescode/sudoku-gen
- @algorithm.ts/sudoku (npm): MIT, 4.0.4 published 2026-03-23, about 3,895 downloads/week, 61 KB unpacked. DLX-family solver and creator; difficulty is a 0.0-1.0 clue-removal knob, not a technique rating. Useful for fast solving and uniqueness checks. https://github.com/guanghechen/algorithm.ts
- fast-sudoku-solver (npm): MIT, 3.0.4 published 2026-09-03, 46 KB unpacked. Solver only. https://github.com/luth1um/sudoku-solver-typescript
- sudoku (npm, dachev): GPL-3.0-or-later per its README, 0.0.3 from 2019. `makepuzzle`, `solvepuzzle`, `ratepuzzle` with a sampling-based numeric rating, not technique-based. https://github.com/dachev/sudoku
- robatron/sudoku.js (GitHub only): MIT, Norvig-style constraint propagation, difficulty presets are givens counts. No steps, no npm package. https://github.com/robatron/sudoku.js
- sudokutoolcollection (npm): MIT, 1.1.3 from 2020. Its README admits "Puzzle uniqueness is not yet implemented", which disqualifies it as a generator. https://github.com/lacrioque/sudoku.js
- tdoku (C++): BSD-2-Clause, last push 2024-07-16. DPLL/SIMD brute-force solver, counter and generator; no human techniques; no WASM build exists anywhere (GitHub search for "tdoku wasm" returns zero repos). Solve speed we do not need for 9x9 in a worker. https://github.com/t-dillon/tdoku
- qqwing (C++, Java, JS): GPL-2.0-or-later, 1.3.4, JS port on npm from 2017, effectively unmaintained. Records per-step technique and cell for a small vocabulary (singles, pairs, pointing, box/line) and rates in four tiers by technique class used. Superseded by MIT options. https://github.com/stephenostermiller/qqwing
- fsss2 (C++): no license file at all, dead since 2019. Legally unusable. https://github.com/dobrichev/fsss2

## Heritage engines and closed sources

### HoDoKu (Java)

GPLv3 (SourceForge). Upstream dead; last release 2.2 in 2012, the author died. Active fork wyzelli/Hodoku2 (hodoku.dev) pushed 2026-09-04, still Java. Full technique ladder with per-step explanations and score-based rating. Matters to us as a spec and as the base of gil/HoDoKu-ts. https://hodoku.sourceforge.net/, https://github.com/wyzelli/Hodoku2

### Sudoku Explainer and forks (Java)

LGPL-2.1, verified from License.txt in 1to9only's mirror. The SE rating (graded by hardest step, scale 1.5 to about 11) is the community standard for difficulty. Active-ish forks (SudokuMonster/SukakuExplainer, 1to9only's) are all Java; no JS or WASM port exists. TSudoku (tsudoku.dev) advertises an SE-compatible TS engine but has implemented no techniques and its repo link 404s. LGPL would let the app stay non-copyleft while using a ported library, but the port does not exist. https://github.com/SudokuMonster/SukakuExplainer

### sudokuwiki.org (Andrew Stuart)

Not open source. The copyright page states: "No part of this website or any of its contents may be reproduced, copied, modified or adapted, without the prior written consent of the author." The solver page adds "for personal and non-commercial use only" (https://www.sudokuwiki.org/Copyright). We may not port or adapt the code. The strategy documentation pages remain a good algorithm spec; copyright covers code and prose, not the techniques.

## Comparison

| Library | License | Last release | Ladder tops out at | Step payload | Rater | Generator | Ships for web |
|---|---|---|---|---|---|---|---|
| sudoku-core 3.0.3 | MIT | 2024-06 | hidden quads + pointing | affected cells only, no cause cells | 5 levels + score | yes | npm, ESM/CJS |
| sudokuru 3.4.0 | GPL/AGPL | 2025-07 | pointing pairs/triplets | cause cells, groups, prose | numeric + strategy flags | no | npm, CJS only |
| gil/HoDoKu-ts | GPL-3.0 | unpublished | full ladder (chains, ALS, fish) | placements, eliminations, explanation | HoDoKu scores | yes | source only |
| rustoku | MIT | 2026-07 (crate) | AIC (chains) | cells + eliminated candidates, cause cells as count | per-step 0-10 points | yes | wasm-pack DIY |
| lisudoku-solver 0.1.33 | AGPL-3.0 | 2026-08 | Nishio forcing chains | rule, cells, values, affected cells | no | no | npm, prebuilt wasm, ~650 KB |
| Emerentius/sudoku | AGPL-3.0 | 2023-12 | jellyfish + XYZ-wing | fully typed deductions | no | basic | wasm DIY |
| retmanski/sudoku_hints | MIT | 2026-06 | X-wing | coords + technique + text | no | no | source only |
| sudoku-gen | MIT | 2023-04 | n/a | none | 4 fixed levels | yes | npm |
| @algorithm.ts/sudoku | MIT | 2026-03 | n/a (DLX) | none | 0-1 knob | yes | npm |
| tdoku | BSD-2 | 2024 | n/a (brute force) | none | loss function | yes | no wasm exists |

## Shortlist recommendation

No permissively licensed, browser-ready engine covers the full technique ladder with teaching-grade step explanations as of 2026-09-06. The full-ladder engines (HoDoKu and Sudoku Explainer lineages, including the one TS port gil/HoDoKu-ts) are GPL or LGPL. The MIT options either stop at intersections or quads (sudoku-core), stop at X-wing (sudoku_hints), or need their own WASM toolchain and give thin cause-cell data (rustoku).

Shortlist:

1. Adopt sudoku-core (MIT), pinned to 3.0.3, for generation, baseline solving, uniqueness checks and coarse grading. It covers the easy and medium tiers and its per-step format is a workable base.
2. Build the teaching hint engine ourselves in TypeScript. Two reasons: nothing permissive goes above X-wing, and even below that ceiling sudoku-core's steps lack the cause cells a teaching hint must highlight. Model the hint payload on sudokuru's shape (strategy, cause cells, groups, placements, removals, prose), reimplement detectors from the sudokuwiki.org strategy pages and the HoDoKu and SE sources as specs. Reimplementing techniques is legal; copying their code is not.
3. Grade puzzles by hardest technique using our own detector ladder, since grading and hinting are the same pass. Calibrate tier labels against SE ratings if we want an external anchor.
4. Watch list. gil/HoDoKu-ts: the only library that fully matches the requirement today, but GPL-3.0 attaches to our shipped client bundle, and it is experimental, unpublished and three months old. rustoku (MIT): the strongest permissive engine, active, chains included; re-evaluate if it publishes a wasm npm package or if we accept owning the wasm-pack build, noting its steps report cause cells only as a count. lisudoku-solver: the only prebuilt drop-in WASM step engine, if AGPL ever becomes acceptable.

The pivot is a license decision. If the team accepts copyleft for a free public app, gil/HoDoKu-ts (full ladder, TS) or lisudoku-solver (prebuilt, shallower) replace most of the build effort. If not, we build the hint engine and rater on an MIT base.

Rejected: sudokuru as a dependency (copyleft, CJS-only, no generation, ceiling no deeper than sudoku-core; its hint payload survives as our design model), tdoku (speed we do not need, no wasm), qqwing (GPL, stale), Emerentius/sudoku (AGPL, dormant), hodoku-difficulty-rating-ts (archived, rater only), fsss2 (no license), sudokuwiki.org code (no license to reuse).

## Gaps we build ourselves

- The technique-explaining hint engine above and partly below sudoku-core's ceiling. This is the predicted gap and it is real. Each technique tier (fish, wings, coloring, chains, per the technique ceiling ticket) is one detector returning technique name, cause cells, candidates and eliminations.
- The technique-based rater: run the detector ladder, report the hardest technique required. Falls out of the hint engine.
- A generate-and-grade pipeline: no surveyed generator targets "requires an X-wing". Generate candidates (sudoku-core), grade with our rater, keep matches. Run it at build time and ship curated puzzle sets rather than generating hard tiers on device.
