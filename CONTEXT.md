# Sudoku learning journey

A web sudoku app where players solve puzzles and learn the human solving techniques behind them, from easy tiers up to a decided ceiling.

## Language

**Technique.** A named human deduction pattern, like Naked Pair or X-wing, that places a digit or eliminates candidates.
_Avoid_: strategy, trick, method

**Candidate.** A digit still possible in a cell.

**Annotation.** A candidate the player has written into a cell. Also the toggleable input state that writes them: annotations on or off, shown as a single toggle in the UI.
_Avoid_: pencil mark, note

**Entry.** Internal name for the default input state that places digits. Never surfaces in the UI; the default state is unnamed there, only the annotation toggle is visible.
_Avoid_: normal mode, digit mode

**Tier.** A grouping of techniques on the ladder, ordered from easy to extreme. Engine and curriculum vocabulary; players never see tier numbers.
_Avoid_: level, rank

**Difficulty.** A user-facing puzzle grade: Easy, Medium, Hard, or Expert, defined by the hardest technique the puzzle requires (naked singles, hidden singles, subsets, patterns).
_Avoid_: tier in UI copy, level

**Pool.** One of the three disjoint puzzle sets in the shipped dataset: free play (per difficulty), daily, and practice (per technique).

**Gate.** The engine check the offline pipeline runs before it writes a puzzle. It accepts a board only when the board has a unique solution, falls to the ladder with no guessing, and earns the difficulty it claims. Nothing else guards the dataset.
_Avoid_: validator, filter

**Ceiling.** The hardest tier the app teaches and hints. Decided on the map: tier 3, the pattern tier, with tier 4 kept open for a future upgrade.

**Detector.** The engine unit for one technique: it finds the pattern on a board and reports the technique, cause cells, candidates, and eliminations. Hints and grading both run the detector ladder.

**Ladder.** The ordered list of detectors, walked tier by tier. It returns the first detection it finds, so a player always meets the cheapest technique that explains the board. Hints and grading both call it, and it is the only engine entry point a caller needs.
_Avoid_: chain, pipeline

**Detection.** What a detector returns when it finds its technique on a board: the technique and tier, the houses to glow, the cause cells and their candidates, the placements, the eliminations, and the pattern geometry. One shape for all 21 techniques.
_Avoid_: hit, match, result

**Lesson.** The teaching unit for one technique: an explanation, at least one worked example, and practice puzzles. The candidate notation lesson is the one exception: an explainer with neither.
_Avoid_: tutorial, course

**Slug.** The lowercase kebab-case identifier of a lesson, derived from its technique name, that names the lesson in its URL and in stored progress. Fixed once published.
_Avoid_: id, key, path

**Chapter.** A named group of lessons in the curriculum: Singles, Candidates and subsets, Patterns. A navigation label, not a difficulty name.
_Avoid_: unit, module, section

**Worked example.** A real board position where the lesson's technique applies, stepped through in front of the player.

**Practice puzzle.** A puzzle attached to a lesson that requires that lesson's technique, plus lower tiers, to solve.

**Practice set.** A lesson's five practice puzzles. All are open from the start; none unlocks another.

**Done.** The state of a lesson with at least one practice puzzle solved. Derived from progress. A hint-assisted solve counts. The candidate notation lesson and the epilogue page are never done.

**Teaching hint.** In free play, the next applicable technique surfaced on the live board with its name and reasoning.
_Avoid_: tip, clue

**Free play.** Solving self-chosen puzzles outside any lesson.

**Auto-candidates.** A setting that fills and maintains every cell's candidates automatically, replacing manual annotations while on. Switching it off hands the player's own annotations back exactly as they stood.

**Daily puzzle.** The one puzzle all players share on a given date, picked deterministically from the daily pool by date index.

**Progress.** The player's record of lessons completed and puzzles solved, kept on their device. There are no accounts.

**Snapshot.** The saved state of one in-progress game (grid, annotations, elapsed time, hints used), kept per game context so an unfinished puzzle survives reload. The undo stack is not part of it.
_Avoid_: autosave, save game

**Game context.** The slot a snapshot is held under: one per free-play difficulty, one for the daily, one per practice puzzle. A new snapshot replaces the one its context already holds.
_Avoid_: session, slot

**History.** The single undo stack of grid edits in one game: entries, erases, and annotation changes. Toggles, hint requests, and checks are view state and never enter it. Undo and redo both walk it; a new edit discards the forward part.
_Avoid_: undo stack in UI copy, action log

**Shortcut sheet.** The dialog listing every key binding, opened with ? and linked from settings.
_Avoid_: cheat sheet, help modal

**Status line.** The one text line in the board's side panel that shows the latest board event, such as a conflict or the current hint stage. Its string also feeds the screen reader live region.
_Avoid_: toast, notification

**Settings.** The player's preferences, held in one dialog opened from the gear in the board page header and stored alongside progress. Every setting applies to every puzzle; the panel carries none of them.
_Avoid_: options, config

**Wash.** The background tint a cell carries to show how it relates to the selected cell: the peer wash over its row, column, and box, the same-digit wash over the cells holding its digit. Both are settings, and neither changes the digit's color.
_Avoid_: highlight, shading

**Colorblind mode.** A settings toggle that adds non-color marks to the informative board states: conflict, same-digit, and the hint anatomy. Off by default; the peer wash never changes.

**Working name.** The provisional product name shown in titles and on the landing page, held in one config constant and absent from slugs, URLs, and stored progress. Currently Rudoku.
_Avoid_: brand, title as a name for the product

**Landing page.** The page at the site root: one tagline, the three entry cards (Lessons, Free play, Daily) and the resume slot. Not a redirect.
_Avoid_: home, start page

**Resume slot.** The one state-derived link on the landing page: the daily snapshot if any, else the free-play snapshot, else the next undone lesson. Empty when nothing applies.
_Avoid_: nudge, continue button

**Engine.** The code that solves a board step by step, generates puzzles, and rates their difficulty. It may be an adopted library, our own code, or a mix.
_Avoid_: solver as a name for the whole engine; a solver is one engine role
