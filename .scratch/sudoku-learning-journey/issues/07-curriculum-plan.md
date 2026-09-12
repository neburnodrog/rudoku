# Curriculum plan

Type: grilling
Status: resolved
Blocked by: 05

## Question

Which techniques get lessons, in what order, from the easiest tier to the decided ceiling? Decide:

- The lesson list and its ordering.
- Content authorship: original explanations written for this app. Technique names are common vocabulary; existing sites' prose is not.
- How many worked examples and practice puzzles each lesson needs.

## Answer

Decided with the user on 2026-09-10.

### Lesson list and order

21 lessons in three chapters, plus an epilogue page. One technique per lesson. The curriculum assumes the player knows the rules of sudoku; there is no rules lesson.

Chapter 1, Singles (tier 1):

1. Naked single, with full house folded in.
2. Hidden single.

Chapter 2, Candidates and subsets (tier 2):

3. Candidate notation. Explainer only: prose plus board illustrations of annotations and auto-candidates, no worked examples, no practice set. The subset lessons after it are the practice.
4. Pointing pairs.
5. Claiming (box/line reduction).
6. Naked pair.
7. Naked triple.
8. Hidden pair.
9. Hidden triple.

Chapter 3, Patterns (tier 3):

10. Naked and hidden quads, one combined lesson. They demo poorly and appear in 268 of 141,672 puzzles combined, so they earn one lesson, not two.
11. X-Wing.
12. Swordfish.
13. Skyscraper.
14. 2-String Kite.
15. Empty Rectangle.
16. Simple Colouring.
17. XY-Wing.
18. XYZ-Wing.
19. W-Wing.
20. Unique Rectangle type 1.
21. BUG+1.

Epilogue: the "beyond this app" reference page from the [Technique ceiling](05-technique-ceiling.md) resolution sits after lesson 21 as the final item in the Patterns chapter flow. It is a page, not a lesson: no examples, no practice set.

Ordering rationale: fish before single-digit patterns because Skyscraper and 2-String Kite explain best as broken X-Wings; Simple Colouring after them since it generalizes single-digit logic; wings next; uniqueness last because it rests on the separate one-solution argument.

Chapter names are Singles, Candidates and subsets, Patterns. They are navigation labels and independent of the user-facing difficulty tier names that [Puzzle sourcing and grading](09-puzzle-sourcing.md) owns.

### Content authorship

All lesson prose is original and drafted by the agent during the build effort, then edited by the user. Drafting is beyond this map; this ticket locks the list, order, and per-lesson contract. Voice: plain, second person, no gamified cheer, matching the paper-and-graphite UI.

### Per-lesson contract

- Worked examples: two per lesson, one minimal canonical position and one realistic mid-solve position. Tier 1 lessons use one. The candidate notation lesson uses none.
- Practice puzzles: five per lesson, each requiring the lesson's technique plus lower tiers only. The build-time pipeline mines rare-technique puzzles at generation time, so rarity does not cap the count. The candidate notation lesson has no practice set.
- Boundary with [Lesson format](08-lesson-format.md): this ticket fixes the counts; 08 decides set mechanics, how worked examples step through, and what completion means.
