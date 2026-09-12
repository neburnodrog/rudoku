# Technique ladder

Type: research
Status: resolved
Blocked by: none

## Question

Catalog the human solving technique ladder from singles to exotic patterns, using the common names. SudokuWiki and Hodoku are the reference vocabularies. Group techniques into tiers from easy to extreme. For each tier record:

- What detecting and explaining it demands from a hint engine.
- How teachable it is as a lesson: does it demo well on a board, does it need candidate fluency first.
- Rough prevalence: how often real puzzles require it.

The output grounds the [Technique ceiling](05-technique-ceiling.md) decision and the [Curriculum plan](07-curriculum-plan.md). Write findings to [research/technique-ladder.md](../research/technique-ladder.md) and link them from the answer.

## Answer

Full findings with sources and per-technique numbers: [research/technique-ladder.md](../research/technique-ladder.md). Reference vocabularies: SudokuWiki's 42-strategy solver order and Hodoku's technique categories with default scores. Prevalence comes from Stuart's incidence study over 141,672 randomly generated puzzles (May 2024).

Five tiers reconcile both sources:

| Tier | Techniques | Hint engine needs | Teachability | Puzzles covered (cumulative) |
|---|---|---|---|---|
| 1. Singles | Full house, naked single, hidden single | House scans, no candidate grid | Instant board demo, no prerequisites | 48.4% |
| 2. Locked candidates and subsets | Pointing/claiming, naked and hidden pairs and triples | Full candidate bookkeeping, bounded enumeration per house | Teaches candidate notation itself; locked candidates and naked pairs demo well, hidden subsets less so | 66.0% |
| 3. Patterns | X-Wing, Swordfish, XY/XYZ/W-Wing, Skyscraper, 2-String Kite, Empty Rectangle, quads, UR type 1, BUG+1, Simple Colouring | Per-digit and bivalue pattern search, pivot/pincer highlighting, still no chain machinery | Best demo tier, shapes are visually crisp; needs tier 2 fluency | ~89.5% |
| 4. Chains | Remote Pairs, X-Chains, XY-Chains, Multi Colours/3D Medusa, Jellyfish, UR 2+, AIC/Nice Loops | Link graph, alternating chain search, chain rendering with step narration | Teachable as a ladder (colouring to AIC) but reading chains takes practice; enthusiast tier | ~96.0% |
| 5. Exotic tail | ALS family, Sue-de-Coq, Death Blossom, finned/complex fish, Exocet, forcing chains/nets, POM, templates | Bespoke machinery per family; forcing trees render poorly as hints | Sources call these computer or expert territory; reference material, not lessons | 100% minus 4 in 141,672 |

Corrections to the rough grouping in the question, both sources agreeing: quads sit in tier 3, not with basic subsets (SudokuWiki Tough 14, Hodoku score 120/150). Jellyfish sits in tier 4, not with X-Wing (SudokuWiki Diabolical, 10 occurrences in 141,672 puzzles). Simple Colouring sits in tier 3, not with chains (SudokuWiki Tough 13, Hodoku Hard 150). Unique rectangles split: type 1 and BUG+1 in tier 3, the harder variants in tier 4. Exocet is not the top of the ladder: SudokuWiki files it at Extreme 29 before AIC and ALS, and Hodoku does not implement it at all.

Decision-ready takeaways:

- Ceiling: tier 4 (XY-Chains/AIC) covers about 96% of random puzzles; tier 3 covers about 89.5%. Each tier 5 technique adds under 0.02% coverage at the highest engine cost.
- The engine cost cliff sits between tiers 3 and 4: through tier 3 everything is bounded pattern search over a candidate grid; tier 4 needs a link graph, chain search, and chain rendering.
- Curriculum order follows the tiers. Tier 1 opens with no candidates, tier 2 introduces candidate notation as its own lesson, tier 3 is the visual showcase, tier 4 is the advanced track, tier 5 is at most a "beyond this app" page.
- Tier labels are editorial. Stuart calls his order a personal choice and draws his own tier borders inconsistently across pages; Hodoku's bands are configurable defaults. The app can name its own difficulty bands as long as the relative order holds.
