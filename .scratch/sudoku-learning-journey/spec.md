# Rudoku build spec

Status: ready-for-agent
Source: [map.md](map.md), tickets 01 to 15, all resolved 2026-09-11. Glossary: [CONTEXT.md](../../CONTEXT.md).

## Problem Statement

A player who wants to get better at sudoku has two kinds of site to choose from. Puzzle sites hand out grids and, at best, reveal a cell when the player is stuck. Technique sites explain X-Wing in prose and static diagrams, then leave the player to go find one in the wild.

So the player stalls in a gap. They solve every Easy puzzle by scanning, hit a Hard puzzle, stare at it, and have no idea which technique the grid is asking for. A reveal-a-cell hint unblocks the puzzle and teaches nothing. Reading a technique page teaches the shape but not the recognition. Nothing connects the named technique to the board in front of them at the moment they need it.

The player also has no route through the material. There is no order to learn the techniques in, no way to practice one technique on demand, and no signal about which techniques are worth learning at all versus which belong to computer solvers.

## Solution

Rudoku is a web sudoku app that teaches the named human techniques and then points them out on the player's own board.

The player gets three ways in from the landing page.

Lessons walk the technique ladder in order, 21 lessons in three chapters from Naked single to BUG+1. Each lesson explains one technique in plain prose, steps through two worked examples on real board positions, and offers a practice set of five puzzles that require that technique.

Free play serves puzzles at four difficulties. Every puzzle carries a teaching hint button. A hint reveals itself in four stages: a nudge, then the technique name, then the cells on the board, then the full explanation and the move. A hint never plays the move. The player makes it.

The daily puzzle gives every player the same Hard grid on the same date, with a local streak.

Everything runs in the browser with no accounts. Progress stays on the device. Every shipped puzzle is solvable by the techniques the app teaches, so a hint never runs out.

## User Stories

### Landing and navigation

1. As a first-time visitor, I want a landing page that names the three entry points, so that I can pick one without reading onboarding copy.
2. As a first-time visitor, I want a one-line tagline, so that I know the app teaches techniques and does not only serve puzzles.
3. As a returning player, I want a resume slot on the landing page, so that I can get back into an unfinished puzzle in one tap.
4. As a returning player, I want the resume slot to prefer my unfinished daily puzzle over my unfinished free play puzzle, so that I do not miss today's grid.
5. As a player with nothing in progress, I want the resume slot to point at my next undone lesson, so that I always have a next step.
6. As a first-time visitor with no progress, I want the resume slot to point at the first lesson, so that I have somewhere to start.
7. As a player who has done everything, I want the resume slot to disappear rather than show a dead link, so that the page stays honest.
8. As a returning player, I want the Free play card to remember my last difficulty, so that I do not re-pick it every visit.
9. As a player, I want the Daily card to show today's date and a solved mark, so that I can see at a glance whether I played today.

### Free play

10. As a player, I want to pick one of four difficulties, so that I can match the puzzle to how much effort I want to spend.
11. As a player, I want an endless supply of puzzles at my chosen difficulty, so that I never hit a wall of finished sets.
12. As a player, I want the app to avoid serving me a puzzle I already solved, so that my time goes into new grids.
13. As a player who has solved every puzzle in a difficulty, I want the pool to recycle rather than stop, so that the app keeps working.
14. As a player, I want to select a cell and then press a digit, so that input works the same by mouse, touch, and keyboard.
15. As a player, I want to write annotations into a cell, so that I can track which candidates are still possible.
16. As a player, I want one toggle that switches between placing entries and writing annotations, so that I do not hunt for a mode menu.
17. As a player, I want to hold Shift to write the other kind of mark for one press, so that I can drop a single annotation without flipping the toggle.
18. As a player, I want an auto-candidates setting, so that I can skip the bookkeeping and focus on the deductions.
19. As a player, I want turning auto-candidates off to give me back my own annotations exactly as they were, so that the setting is safe to try.
20. As a player, I want unlimited undo and redo over every grid edit, so that a misplaced digit costs nothing.
21. As a player, I want toggles and hint presses to stay out of my undo history, so that undo only walks my actual moves.
22. As a player, I want digit buttons that show how many of each digit are left, so that I can spot a nearly placed digit without counting.
23. As a player, I want to choose whether peers of the selected cell are washed and whether matching digits are highlighted, so that the board shows me only the help I asked for.
24. As a player, I want to choose whether conflicts are marked in red, so that I can see a contradiction I created without the board doing it unasked.
25. As a player, I want mistake feedback off by default, so that the app does not solve the puzzle by flagging every wrong digit.
26. As a player who wants a safety net, I want a setting that flags wrong digits immediately, so that I can practice without compounding an error.
27. As a player, I want a check-board action on demand, so that I can find out whether I am still on track at a moment of my choosing.
28. As a player, I want a running timer, so that I can measure myself against my past solves.
29. As a player who finds the timer stressful, I want to hide it, so that I can play without the clock.
30. As a player, I want a stats panel when I solve a puzzle, showing time, difficulty, and hints used, so that I can see how the solve went.
31. As a player, I want a one-tap next puzzle at the same difficulty, so that I can keep going without navigating.
32. As a player, I want my unfinished puzzle to survive a reload, so that a closed tab does not cost me the grid.

### Teaching hints

33. As a stuck player, I want a hint button, so that I can get moving again.
34. As a stuck player, I want the first hint stage to be a nudge and not the answer, so that I can still find the move myself.
35. As a stuck player, I want the second stage to name the technique, so that I can go look for that pattern on my own.
36. As a stuck player, I want the third stage to highlight the cells, so that I can see the pattern I failed to spot.
37. As a stuck player, I want the fourth stage to explain the deduction and name the move, so that I understand why the move is forced.
38. As a player, I want the hint to never play the move for me, so that finishing the puzzle stays my work.
39. As a player, I want the hint to live in the side panel, so that hint text never covers the board.
40. As a player, I want hints to be unlimited, so that I never ration them out of fear.
40b. As a player who does not want hints, I want to turn them off, so that the hint control leaves my board.
41. As a player, I want a hint counter in my completion stats, so that I can watch my hint use drop over time.
42. As a player, I want the hint to carry the technique name and its tier, so that I can jump from a hint to the lesson that teaches it.
43. As a player, I want the highlighted cells to stay up after the explanation, so that I can make the move while looking at the pattern.
44. As a player, I want to dismiss a hint, so that I can go back to a clean board.

### Lessons

45. As a learner, I want an index of every lesson grouped into chapters, so that I can see the whole route before starting.
46. As a learner, I want the lessons ordered from easiest technique to hardest, so that each lesson can build on the last.
47. As a learner, I want a lesson on candidate notation before the subset lessons, so that I can read the notation those lessons depend on.
48. As a learner, I want each lesson on one scrolling page, so that I can skim to the part I need.
49. As a learner, I want plain prose written in second person with no cheer, so that the explanation stays readable.
50. As a learner, I want two worked examples per lesson, one minimal and one from a real mid-solve position, so that I can see the technique in the clean case and the messy case.
51. As a learner, I want to step a worked example forward and back at my own pace, so that I can re-read a step I did not follow.
52. As a learner, I want worked examples to use the same highlighting as free play hints, so that I recognize the pattern when a hint shows it later.
53. As a learner, I want the worked example board to reject my input, so that I do not break the demonstration by typing into it.
54. As a learner, I want five practice puzzles per lesson, each requiring that lesson's technique, so that I can practice recognizing it on demand.
55. As a learner, I want all five practice puzzles open from the start, so that nothing gates my practice.
56. As a learner, I want practice puzzles to play in the same board as free play, so that I do not learn a second set of controls.
57. As a learner, I want the practice board to show which technique it is drilling, so that I know what to look for.
58. As a learner, I want hints available in practice puzzles, so that a technique I just met does not stop me cold.
59. As a learner, I want a hint-assisted solve to count as solved, so that using the teaching tool is not punished.
60. As a learner, I want a lesson marked done once I solve one of its practice puzzles, so that progress reflects doing and not reading.
61. As a learner, I want per-puzzle checkmarks on all five, so that I can see how much of a practice set I worked through.
62. As a learner, I want to replay a practice puzzle, so that I can beat my earlier time or hint count.
63. As a learner, I want a replay to keep my best run, so that a bad second attempt does not erase a good first one.
64. As a learner, I want a next-lesson link after finishing a lesson, so that I can keep moving through the curriculum.
65. As a learner, I want previous and next links on every lesson, so that I can walk the curriculum in either direction.
66. As a learner, I want a page naming the techniques beyond this app, so that I know what exists past the ceiling and where to read about it.
67. As a learner, I want a deep link to a single practice puzzle, so that I can bookmark or share one.

### Daily puzzle

68. As a player, I want one shared puzzle per date, so that I am solving the same grid as everyone else that day.
69. As a player, I want the daily puzzle to be the same on every device without an account, so that the shared grid needs no login.
70. As a player, I want a local streak on daily completion, so that I have a reason to come back tomorrow.
71. As a player, I want my unfinished daily to survive a reload, so that I can finish it later in the day.

### Accessibility

72. As a screen reader user, I want the board exposed as a grid of cells, so that my reader can navigate it as a grid.
73. As a screen reader user, I want a cell's label to carry its row, column, value, given or entry status, annotations, and conflict state, so that I can read the board without sight.
74. As a screen reader user, I want placements, erasures, conflicts, and hint stages announced, so that I know what changed.
75. As a screen reader user, I want to finish a whole puzzle with the keyboard alone, so that the app is playable and not only readable.
76. As a sighted player, I want one status line showing the latest board event, so that I read the same information the screen reader announces.
77. As a colorblind player, I want a setting that adds non-color marks to conflicts, matching digits, and hint highlights, so that I can tell the states apart.
78. As a keyboard user, I want Tab to move focus normally and never be captured by the board, so that I can leave the grid.
79. As a keyboard user, I want a visible focus outline on every control that is never suppressed, so that I can see where I am.
80. As a touch user, I want every panel control to be at least 44 by 44 pixels, so that I can hit it reliably.
81. As a player who set reduced motion in the OS, I want glows and overlays to appear instantly, so that the board does not animate at me.
82. As a keyboard user, I want a shortcut sheet on the ? key and from settings, so that I can find a binding without guessing.

### Progress and settings

83. As a player, I want my progress kept on my device with no account, so that I can play without signing up.
84. As a player, I want my settings to persist, so that I do not re-set the timer and mistake feedback every visit.
85. As a player, I want an app update to keep my existing progress readable, so that a new version does not wipe my history.
86. As a player whose stored data is corrupt, I want the app to start clean rather than break, so that a bad write does not lock me out.

### Discovery

87. As someone searching for a technique by name, I want a lesson page that ranks for it, so that I can find the explanation.
88. As someone sharing a lesson link, I want a title and description preview, so that the link reads as more than a bare URL.
89. As a search engine, I want practice puzzle pages excluded from the index and pointed at their lesson, so that thin pages do not compete with the lesson.

## Implementation Decisions

### Platform

Next.js App Router with TypeScript, deployed as static output on Vercel. No server code runs at request time. Lesson pages build statically at build time. Game pages are static shells with client islands.

The engine runs on the main thread as synchronous pure functions. Tier 1 to 3 detectors on a 9x9 board finish in microseconds to low milliseconds, so a web worker would add async plumbing for no felt gain. Purity is the contract, so a worker can wrap the same functions later without changing them.

### Licensing

Copyleft dependencies are acceptable in the client bundle. When a permissive and a copyleft option are comparable on merits, take the permissive one. Own code carries MIT headers. Tagged releases in the public repo must match production deploys, and license texts for every shipped dependency ship with the app. sudokuwiki.org is a specification source only. Never copy its code or its prose.

### Engine

Adopt sudoku-core, pinned at 3.0.3, for generation, brute solving, and uniqueness checks. Build every technique detector in house, including the ones sudoku-core nominally covers, because its steps name affected cells and a teaching hint must highlight cause cells.

The ceiling is tier 3 of the technique ladder. One ladder serves lessons, hints, and grading.

- Tier 1: full house, naked single, hidden single.
- Tier 2: pointing, claiming, naked and hidden pairs and triples.
- Tier 3: naked and hidden quads, X-Wing, Swordfish, Skyscraper, 2-String Kite, Empty Rectangle, Simple Colouring, XY-Wing, XYZ-Wing, W-Wing, Unique Rectangle type 1, BUG+1.

Every detector sits behind one interface. This shape came out of the hint prototype and fixes what a teaching hint needs, so record it as the contract rather than as prose:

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

The ladder walks detectors in tier order and returns the first detection. Hint search and grading both call it. Grading reports the hardest technique a puzzle requires by solving it with the ladder and taking the maximum.

Tier 4 chains stay open by architecture. New detectors go behind the same interface. HoDoKu-ts and rustoku stay on the watch list for that day.

### Board state

Zustand with reducer-style actions. One board store holds the grid, annotations, selection, input state, and history. A separate thin store holds settings. Actions are pure functions callable without React. The engine reads board state through the store, outside React.

Input has two states. Entry is the default and carries no user-facing name. Annotation is the other, shown as one icon-only pencil toggle labeled "Annotations". Shift inverts the current state for one keypress or one digit-button click.

Input is cell-first only. A digit with no cell selected does nothing and the status line says to select a cell. There is no number-first path.

History is a single stack of grid edits: entries, erases, and annotation changes. The annotation toggle, the auto-candidates toggle, hint requests, and on-demand checks are view state and never enter history. Undo and redo both walk the one stack. A new edit discards the forward part. Undo while auto-candidates is on restores the entry and recomputes candidates. Turning auto-candidates off restores the player's manual annotations exactly as they stood before it went on.

Collisions are fixed. A given ignores digits and erase. In the annotation state a digit on a cell that holds an entry is blocked. Pressing the digit a cell already holds is a no-op that adds no history step. Erase removes the entry if there is one, otherwise it clears every annotation in the cell.

The key map is locked by ticket 13 and reproduced in the shortcut sheet. Digits, Space, H, Escape, and the history keys fire anywhere on the game page. Arrows, Shift+Arrows, Home, and End move the selection only while the board has focus. Tab is never intercepted. Cmd is accepted wherever Ctrl is listed. No game key fires while a dialog is open.

### Board and panel

The Workbench layout wins: board on the left, panel on the right, panel stacking below the board on narrow screens. The panel holds the digit pad with per-digit remaining counts, the annotation toggle, erase, undo, redo, the hint control, and the status line. Placed-out digits fade. The panel carries no preferences: auto-candidates and every highlight live in settings.

Visual language: cool paper ground, white cells, graphite ink, deep teal accent, Instrument Sans with tabular numerals. Givens are bold ink, entries are teal. The selected cell is outlined in the accent, always.

Everything else the board draws about the selection is a setting, amended 2026-09-12 because these are player preferences rather than per-puzzle choices. Peer wash defaults off, same-digit amber wash defaults on, brick-red conflict marking defaults on, auto-candidates defaults off, and teaching hints default on. The settings table lives in ticket 22. Auto-candidates keeps its rule: switching it off restores the player's manual annotations exactly. Only the control moved.

The board is an ARIA grid with 9 rows of gridcells and a roving tabindex on the selected cell. A cell's accessible name carries row, column, value or "empty", given or entry status, annotations, and conflict state. A polite live region announces placements, erasures, conflicts, and hint stage reveals, fed by the same string the status line shows.

Colorblind mode is a settings toggle, off by default. On, conflict digits gain an underline, same-digit matches gain a ring, and the hint house glow gains a dashed border. The peer wash stays color-only in both states. No palette swap.

Every panel control hits 44 by 44 CSS pixels. Board cells are exempt as a contiguous grid and grow to the viewport. Focus is a 2px accent outline at 2px offset, never suppressed. The board honors prefers-reduced-motion with no in-app motion toggle.

### Hints

Four stages, one per press of the hint control or the H key: nudge, technique name with a rough locator, highlighted cells, then the full explanation with the concrete move. There is no Apply button at any stage. Hints are unlimited and the counter feeds completion stats. A setting turns hints off entirely, which hides the hint control and makes the H key do nothing. Each hint carries its technique name and tier chip.

Hint anatomy on the board: warm house glow for where to look, teal rings on the defining cells with a heavier ring on a wing's pivot, acting candidates filled teal, eliminated candidates struck through on red, and an SVG overlay for pattern geometry.

Explanation prose follows one pattern: state what the defining cells hold, walk the implication in one or two sentences, name the elimination or placement.

### Curriculum

21 lessons in three chapters plus an epilogue page, one technique per lesson.

Singles: naked single with full house folded in, hidden single.

Candidates and subsets: candidate notation, pointing pairs, claiming, naked pair, naked triple, hidden pair, hidden triple.

Patterns: quads as one combined lesson, X-Wing, Swordfish, Skyscraper, 2-String Kite, Empty Rectangle, Simple Colouring, XY-Wing, XYZ-Wing, W-Wing, Unique Rectangle type 1, BUG+1.

The epilogue names the tier 4 and 5 families with outbound links. It is content, not engine work.

Each lesson is one .mdx file: prose in Markdown, worked-example steppers and the practice set as embedded components. Worked-example step data lives in colocated TS or JSON next to the MDX.

Per-lesson contract: two worked examples, one minimal canonical position and one realistic mid-solve position. Tier 1 lessons use one. Candidate notation uses none and has no practice set. Five practice puzzles per lesson, each requiring that lesson's technique plus lower tiers only.

A worked example is a demonstration stepper with Next and Back. It reuses the hint anatomy. The board takes no free input, there is no autoplay, and no move is required from the player.

A practice puzzle is a full puzzle in the free-play Workbench plus a chip naming the target technique. All five are open. The next-puzzle CTA targets the first unsolved one. A replay keeps the best time and lowest hint count.

Done means at least one practice puzzle solved. It is derived from stored solved ids, never stored. A hint-assisted solve counts. Candidate notation and the epilogue are never done and do not count toward chapter progress.

Lesson prose is original, drafted during the build and edited by the user. Voice is plain and second person with no gamified cheer.

### Routes

- `/` landing page, not a redirect.
- `/lessons` one index listing all 21 lessons grouped by chapter, with anchors `#singles`, `#subsets`, `#patterns`. Chapters get no routes.
- `/lessons/<slug>` flat, chapter never in the URL.
- `/lessons/<slug>/practice/<n>` for n from 1 to 5.
- `/play/<difficulty>` for easy, medium, hard, expert. `/play` redirects to the last played difficulty, or easy.
- `/daily` today's puzzle only. No dated URLs and no archive.

Slugs are lowercase kebab-case of the technique name, fixed once published. Exceptions: `quads`, `2-string-kite`, `simple-colouring`, `unique-rectangle`, `bug-plus-one`, `beyond`.

### SEO

Lesson title pattern is "<Technique> · Rudoku". The index is "Sudoku lessons · Rudoku" and the epilogue "Beyond this app · Rudoku". Meta description comes from MDX frontmatter. Every lesson page carries a canonical URL, Open Graph title and description, LearningResource and BreadcrumbList JSON-LD, and previous and next links in curriculum order with the epilogue last.

`sitemap.xml` and `robots.txt` generate at build. Indexed: the lessons index, every lesson, the epilogue, the four play pages, and the daily. Noindex with canonical pointing at the parent lesson: every practice puzzle page.

### Puzzle dataset

The generate-and-grade pipeline is an offline script in the repo. Its output dataset is checked in. Deploys never regenerate it, so the daily puzzle cannot shift under a redeploy and dataset changes show up in review.

The pipeline gates every puzzle before writing it. A puzzle ships only if it has a unique solution, is solvable start to finish by the detector ladder up to its difficulty with no guessing, and genuinely requires its difficulty's criterion.

Four user-facing difficulties map onto the ladder:

| Difficulty | Grading criterion |
| --- | --- |
| Easy | solvable with naked singles only |
| Medium | requires hidden singles |
| Hard | requires at least one tier 2 subset technique |
| Expert | requires at least one tier 3 pattern technique |

Three disjoint pools:

- Free play: 500 puzzles per difficulty. Each record carries givens, solution, difficulty, hardest technique, and id.
- Daily: an ordered pool of 730 Hard puzzles. The day index is days since a fixed epoch modulo pool size, so every player on a date gets the same puzzle with no server.
- Practice: 5 puzzles per lesson technique, keyed by technique id, each with hardest required technique equal to the lesson's technique.

Each pool and difficulty ships as its own module, loaded by dynamic import when the player enters that mode, so lesson readers never download puzzles.

Free-play ordering picks at random from the difficulty's pool minus locally solved ids. When none remain, the solved set for that difficulty resets and the pool recycles.

### Progress storage

One versioned localStorage document behind a small storage module. Fields: version, free play solved ids with per-solve stats per difficulty, daily solved dates with stats, lessons solved practice ids with stats, settings, and snapshots. Settings hold mistake feedback, timer visibility, colorblind mode, peer wash, same-digit wash, conflict marking, auto-candidates, and teaching hints.

Migrations are pure functions stepping version n to n+1, run at load. Unreadable or corrupt data falls back to an empty document and the old blob is kept under a backup key.

One snapshot per game context: free play per difficulty, the daily, and each practice puzzle. A snapshot holds grid, annotations, elapsed time, and hint counter. History is not persisted. Writes debounce at about one second and flush on pagehide.

### Naming

The working name is Rudoku, held in one config constant. It is provisional and collides with an existing sudoku app. The name never appears in slugs, stored progress keys, or URLs, so a rename touches copy and titles only. Target host is `sudoku.rubenkarlsson.com`. No domain is bought.

## Testing Decisions

A good test states external behavior and survives a rewrite of the code under it. Assert what a caller can see: the detection a board produces, the state an action leaves behind, the text a player reads. Never assert on a private helper, a call count, or the internal order of detector checks. When a test needs a board, build it from a givens string and let the code derive the rest.

The codebase commits to three seams. There is no prior art in this repo, so these tests are the prior art for everything that follows.

### Seam 1: the engine API

The unit is the ladder, not the detector. Tests call the ladder on a board and assert the returned detection: technique, cause cells, cause candidates, placements, eliminations. Individual detectors are never imported by a test. This keeps the 21 techniques behind one entry point, so adding a tier 4 detector later changes no existing test.

Cover per technique: at least one board where the technique is the first thing the ladder finds, with the full detection asserted, and at least one near-miss board where the pattern almost holds and the ladder must not report it.

Cover for grading: a board per difficulty asserting the reported hardest technique, and a board that falls to singles asserting it does not grade as Hard.

Worked example step data and the hint explanation strings are engine output. Test them here, not through the browser.

### Seam 2: board store actions

Tests call store actions directly with no React and assert the resulting state. This is where the input and history rules live, because they are cheap to state here and expensive to state in a browser.

Cover: entry placement, annotation toggling, Shift inversion, erase precedence of entry over annotations, the given and entry collisions, the no-op repeat digit, undo and redo across every edit kind, the forward-history discard on a new edit, auto-candidates on and off restoring manual annotations, and the exclusion of toggles and hint requests from history.

Also cover the pure pieces around the store at this seam: progress migrations from each version to the next, corrupt-data fallback, snapshot round-trip, free-play unseen-then-recycle selection, and the daily index calculation across an epoch boundary.

### Seam 3: the browser

Two tools. Vitest with Testing Library covers component behavior in jsdom: panel rendering, digit remaining counts, hint stage text, worked-example stepping, and lesson page composition. Playwright covers the commitments jsdom cannot check honestly.

Playwright cover: solving a short puzzle with the keyboard alone, roving tabindex movement across the ARIA grid, live region announcements on placement and conflict and hint stages, focus visibility, the 44px panel controls, the shortcut sheet opening and closing, and reduced-motion behavior. Run an automated accessibility check on the board page, the lessons index, a lesson page, and the landing page.

Keep Playwright journeys few and whole. One free-play solve, one practice solve that marks a lesson done, one daily solve, one resume after reload.

### The dataset

The pipeline is the only gate. It refuses to write a puzzle that fails uniqueness, ladder solvability, or the difficulty criterion. CI does not re-grade the checked-in dataset.

That gate is code, so test it at seam 1: feed the gate a puzzle that fails each rule and assert rejection. A detector change that would invalidate shipped puzzles is caught by regenerating, not by CI.

## Out of Scope

- Accounts, sign-in, and cross-device sync. Progress stays on the device.
- Mastery gating. Nothing locks. Lessons and practice puzzles are all open from the start.
- Native or app-store apps. Responsive web only.
- Leaderboards, multiplayer, and race modes.
- Tier 4 and tier 5 techniques as detectors, lessons, or hints. They get named on the epilogue page and nothing more.
- Puzzle generation in the browser. The dataset is checked in.
- A daily archive or dated daily URLs.
- Buying a domain or resolving the Rudoku name collision before launch.
- Server-side rendering or any request-time server code.
- Writing the lesson prose. The build drafts it; this spec fixes the list, the order, and the per-lesson contract.

## Further Notes

The daily pool holds 730 puzzles, so year three replays year one. Top the pool up before that date rather than changing the index formula, because changing the formula reshuffles every future date.

Slugs are fixed once published. Stored progress keys off them, so a slug change orphans a player's lesson progress.

The technique ceiling is a product decision, not a dependency one. Every detector sits behind one interface, so tier 4 means new detectors or a fresh look at HoDoKu-ts and rustoku, not a rewrite.

Tier numbers are engine and curriculum vocabulary. Players see difficulty names and chapter names, never tier numbers.

The prototypes at `prototypes/board-ui-prototype.html` and `prototypes/hint-experience-prototype.html` are the primary source for the visual direction and the hint anatomy. They are direction, not production code. Read them before building the board.

The map notes one remaining item of fog: whether the closed map hands off as is or a follow-up effort writes a build spec. This file closes it.
