# Technique ceiling

Type: grilling
Status: resolved
Blocked by: 01, 02, 11

## Question

Where do the curriculum and the hint engine stop? Decide the ceiling tier using the [Library survey](01-library-survey.md) (what the shortlisted engines already detect) and the [Technique ladder](02-technique-ladder.md) (what each tier costs to explain and teach). The user deferred this during charting on purpose; bring the evidence, then decide together.

## Answer

Decided with the user on 2026-09-06.

The ceiling is tier 3 of the [Technique ladder](02-technique-ladder.md): X-Wing, Swordfish, XY/XYZ/W-Wing, Skyscraper, 2-String Kite, Empty Rectangle, naked and hidden quads, UR type 1, BUG+1, Simple Colouring. That covers about 89.5% of random puzzles, every technique demos crisply on a board, and everything stays on the cheap side of the engine cost cliff: bounded pattern search over a candidate grid, no chain machinery.

Curriculum, hints, and grading share the one ladder. The build-time generate-and-grade pipeline curates puzzles so nothing shipped requires a technique past tier 3, which guarantees hints never run out on a shipped puzzle. A single "beyond this app" reference page names the tier 4 and 5 families with outbound links; it is content, not engine work.

Engine, judged on merits with license off the table per [License stance](11-license-stance.md):

- Adopt sudoku-core (MIT, pin 3.0.3) for generation, uniqueness checks, and brute solving.
- Build all tier 1 to 3 hint detectors ourselves, including the tiers sudoku-core nominally covers, because its steps name only affected cells and a teaching hint must highlight cause cells. One detector per technique, each returning technique name, cause cells, candidates, and eliminations, payload modeled on sudokuru's hint shape. Grading runs the same detectors and reports the hardest technique required.
- HoDoKu-ts loses on merits at this ceiling. Fresh check today: last push still 2026-08-24, 0 stars, single author, self-labeled experimental, and despite a README install line the npm registry returns 404 for hodoku-ts, so it ships from source only. Its advantage is chain and ALS machinery tier 3 does not need.
- lisudoku-solver loses too: active (pushed 2026-09-06) but no generator, no rater, and a ladder that does not match the tiers.

The tier 4 upgrade stays open by architecture, not by dependency: every technique sits behind the same detector interface, so chains later mean new detectors behind it, or a fresh look at HoDoKu-ts and rustoku (both on the watch list) at that time. Tier labels shown to users are decided with [Puzzle sourcing and grading](09-puzzle-sourcing.md), not here.
