# Library survey: sudoku engines for JS and TS

Type: research
Status: resolved
Blocked by: none

## Question

Which existing libraries (JS, TS, or WASM-friendly) can serve as the app's core engine pieces:

1. A logical solver that solves step by step and reports the human technique used at each step, with the cells and candidates involved. This powers teaching hints.
2. A puzzle generator.
3. A difficulty or technique rater, so puzzles can be graded by the hardest technique they require.

For each candidate record license, maintenance state, technique coverage against the standard ladder, browser and web worker compatibility, and bundle size. The standing preference is to adopt libraries even for core pieces where licenses allow, so end with a shortlist recommendation and name the gaps we would have to build ourselves.

Write findings to [research/library-survey.md](../research/library-survey.md) and link them from the answer.

## Answer

Full findings with sources: [research/library-survey.md](../research/library-survey.md). Surveyed 2026-09-06 across npm, GitHub, crates.io and project sites.

No permissively licensed, browser-ready engine covers the full technique ladder with teaching-grade step explanations. The full-ladder engines are copyleft: HoDoKu (GPLv3, Java, plus gil/HoDoKu-ts, an experimental unpublished GPL-3.0 TS port), Sudoku Explainer (LGPL-2.1, Java, no JS port exists), and lisudoku-solver (AGPL-3.0, the only prebuilt WASM step engine on npm). sudokuwiki.org's solver is proprietary, personal use only, and may not be ported.

Shortlist:

1. Adopt sudoku-core (MIT, pin 3.0.3) for generation, baseline solving, uniqueness checks and coarse grading. Ceiling: hidden quads plus pointing eliminations. Its steps name affected cells but not the cause cells a teaching hint must highlight.
2. Build the teaching hint engine ourselves in TypeScript: detectors for the ladder the technique ceiling ticket picks (fish, wings, coloring, chains), each returning technique, cause cells, candidates and eliminations. Model the payload on sudokuru's hint shape; reimplement from sudokuwiki.org and HoDoKu/SE documentation as specs, which copyright permits.
3. Grade puzzles by hardest technique with that same detector ladder, and run a generate-and-grade pipeline at build time to ship curated puzzle sets per tier.
4. Watch list: gil/HoDoKu-ts (GPL-3.0, full ladder, matches the requirement exactly if copyleft is acceptable) and rustoku (MIT, active, chains included, but we would own the wasm-pack build and its cause-cell data is thin).

The pivot is a license decision. Accepting copyleft for this free public app would replace most of the build effort; staying permissive means we build the hint engine and rater ourselves on an MIT base. The predicted gap is confirmed: the technique-explaining hint engine, the technique-based rater, and a technique-targeting generation pipeline are the pieces we build.
