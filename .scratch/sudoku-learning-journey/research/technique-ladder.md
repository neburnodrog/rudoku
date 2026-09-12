# Technique ladder research

Researched 2026-09-06 for [issues/02-technique-ladder.md](../issues/02-technique-ladder.md). Two reference vocabularies, cross-checked: Andrew Stuart's SudokuWiki and hobiwan's Hodoku.

## Sources

- SudokuWiki solver strategy order: https://www.sudokuwiki.org/sudoku.htm
- SudokuWiki strategy families: https://www.sudokuwiki.org/Strategy_Families
- SudokuWiki grading paper: https://www.sudokuwiki.org/Sudoku_Creation_and_Grading.pdf (Stuart, 2007, updated 2012 and 2023)
- SudokuWiki incidence study: https://www.sudokuwiki.org/The_Relative_Incidence_of_Sudoku_Strategies (141,672 randomly generated puzzles, May 2024)
- Hodoku techniques index and per-category pages: https://hodoku.sourceforge.net/en/techniques.php
- Hodoku rating model: https://hodoku.sourceforge.net/en/docs_cre.php and docs_solv.php
- Hodoku 2.2.0 default scores: Options.java, cross-checked in two forks (github.com/1to9only/HoDoKu and github.com/PseudoFish/Hodoku). The doc pages confirm the level names and the sum-of-scores model but publish no per-technique numbers.

## How each source structures the ladder

### SudokuWiki

The solver applies 42 numbered strategies in fixed order. Stuart's caveat, quoted from sudoku.htm: "The order of these advanced strategies - and my inclusion of them in categories 'tough', 'diabolical' and 'extreme' are my personal choice after close study and are roughly in order of complexity."

- Basic (1-5): singles; naked and hidden pairs; pointing pairs; box/line reduction; naked and hidden triples.
- Tough (6-16): BUG+1, X-Wing, Unique Rectangles type 1, Chute Remote Pairs, Y-Wing (XY-Wing), W-Wing, Rectangle Elimination, Simple Colouring, naked and hidden quads, Swordfish, XYZ-Wing. Gurth's Theorem sits unnumbered at the top for symmetric puzzles.
- Diabolical (17-26): X-Cycles, XY-Chain, 3D Medusa, Jellyfish, Unique Rectangles 2+, various static patterns (Fireworks, Avoidable Rectangles), Extended and Hidden Unique Rectangles, WXYZ-Wing, Aligned Pair Exclusion.
- Extreme (27-41): Grouped X-Cycles, Forcing Nets, Exocet, Finned X-Wing, Finned Swordfish, Alternating Inference Chains, Almost Locked Sets, Death Blossom, Sue-de-Coq, Digit/Nishio/Cell/Unit/Quad Forcing Chains, Pattern Overlay Method.
- "Last Resort" (42): Bowman's Bingo.

Grades run Kids, Gentle, Moderate, Tough, Diabolical, Extreme. Grading sums weighted strategy scores and measures bottlenecks (elimination opportunities per round). About 1 in 5,000 random puzzles defeats the whole strategy list.

### Hodoku

Categories from the techniques index, in doc order: Singles (full house, hidden single, naked single); Intersections (locked candidates type 1 pointing, type 2 claiming); Naked Subsets (pair, triple, quad, plus locked pair/triple); Hidden Subsets (pair, triple, quad); Basic Fish (X-Wing, Swordfish, Jellyfish); Finned/Sashimi Fish; Complex Fish (Franken, Mutant, Siamese); Single Digit Patterns (Skyscraper, 2-String Kite, Turbot Fish, Empty Rectangle); Uniqueness (UR types 1-6, Hidden Rectangle, Avoidable Rectangle, BUG+1); Wings (XY-Wing, XYZ-Wing, W-Wing); Miscellaneous (Sue de Coq); Coloring (Simple Colors, Multi Colors); Chains and Loops (Remote Pair, X-Chain, XY-Chain, Nice Loop/AIC, Grouped Nice Loop); Almost Locked Sets (ALS-XZ, ALS-XY-Wing, ALS Chain, Death Blossom); Methods of Last Resort (Templates, Forcing Chain, Forcing Net, Kraken Fish, Brute Force).

Rating model: every step type carries a score, the puzzle's score is the sum over its solution path, and five levels band the sum: Easy to 800, Medium to 1000, Hard to 1600, Unfair to 1800, Extreme above. A puzzle's level is at least the level of its hardest step. Selected default scores: singles 4-14; locked candidates 50; naked pair 60, hidden pair 70, naked triple 80, hidden triple 100; UR types and BUG+1 100; naked quad 120, hidden quad 150; Empty Rectangle 120, Skyscraper 130, 2-String Kite 150; X-Wing 140, Swordfish 150, Jellyfish 160; W-Wing 150, XY-Wing 160, XYZ-Wing 180; Simple Colors 150, Multi Colors 200; X-Chain 260, XY-Chain 260, Nice Loop/AIC 280, Grouped Nice Loop 300; ALS-XZ 300, ALS-XY-Wing 320, ALS Chain 340; Sue de Coq 250; Forcing Chain 500, Forcing Net 700, Templates 10000, Brute Force 10000.

Hodoku does not implement or document Exocet at all (zero mentions in the docs and in the 2.2.0 source). Exocet lives in the enjoysudoku forum literature and matters only for hardest-known puzzles.

## Tier synthesis

Five tiers reconcile both vocabularies. Technique names are the common ones both sources use.

### Tier 1: singles

Full house, naked single, hidden single.

- Hint engine: no candidate grid required. Scan each house for a missing digit or each cell for a single option. Explanation is one highlighted cell plus one house.
- Teachability: demos instantly on any board. No candidate fluency needed. The natural first lessons.
- Prevalence: 48.4% of the 141,672 random puzzles in Stuart's study solve with singles alone. Singles account for 88.8% of all strategy applications across the whole set.

### Tier 2: locked candidates and basic subsets

Locked candidates type 1 (pointing) and type 2 (claiming, box/line reduction); naked and hidden pairs and triples.

- Hint engine: requires full candidate bookkeeping. Detection is bounded enumeration: intersections per box-line, subset combinations per house. Explanation highlights the defining cells and the eliminated candidates. No chains, no graphs.
- Teachability: this tier teaches candidate notation itself. Locked candidates demo cleanly as a picture. Naked pairs demo well; hidden subsets are harder to see because the defining candidates hide among others (Hodoku's docs make the same point).
- Prevalence: a further 17.6% of puzzles need nothing beyond naked/hidden pairs, so tiers 1-2 cover 66.0%. Pointing pairs appear in 23% of all puzzles, naked pairs in 31.7%.

Correction to the assumed grouping: quads do not belong here. SudokuWiki places naked/hidden quads at Tough position 14, after X-Wing, Y-Wing, and Simple Colouring. Hodoku scores them 120/150, in its Hard band with the fish and wings.

### Tier 3: patterns (fish, wings, single digit patterns, easy uniqueness, simple colouring)

X-Wing, Swordfish; XY-Wing (Y-Wing), XYZ-Wing, W-Wing; Skyscraper, 2-String Kite, Empty Rectangle; naked and hidden quads; Unique Rectangle type 1, BUG+1; Simple Colouring; Rectangle Elimination.

- Hint engine: still bounded pattern search over the candidate grid, but now per digit across houses (fish: row/column position sets; single digit patterns: strong links on one digit) and over bivalue cells (wings). Uniqueness needs rectangle detection over two boxes plus the unique-solution assumption. Explanation needs pivot/pincer or base/cover highlighting. No general chain machinery yet.
- Teachability: the strongest demo tier. Fish rectangles and wing shapes are visually crisp. Hodoku notes Skyscraper "can be easily spotted" and 2-String Kite "can be found in lots of sudokus". Requires full candidate fluency from tier 2. Natural middle of the curriculum.
- Prevalence: puzzles between the pairs-only band and the diabolical band, about 23.5% of the set. Per technique, of 141,672 puzzles: Simple Colouring 12.5%, Y-Wing 10.4%, Rectangle Elimination 8.3%, X-Wing 5.4%, XYZ-Wing 3.8%, Swordfish 0.6%, naked quads 255 puzzles, hidden quads 13.

Corrections: Simple Colouring is a Tough/Hard technique in both sources, not a chain-tier one. Uniqueness splits: UR type 1 and BUG+1 sit here, the harder UR variants a tier up. W-Wing and the single digit patterns were missing from the assumed grouping; both sources place them here.

### Tier 4: chains and colouring extensions

Remote Pairs, X-Chains (X-Cycles), XY-Chains, Multi Colours / 3D Medusa, Jellyfish, Unique Rectangles 2+, Hidden and Extended Unique Rectangles, WXYZ-Wing, Alternating Inference Chains (Nice Loops), Grouped X-Cycles/AICs.

- Hint engine: the big implementation jump. Requires a link graph (strong and weak links over candidates), alternating-chain search, loop and discontinuity rules, and chain rendering (arrows or colors on the board) with "if A then B" narration. Hodoku: "Every known sudoku can be solved using only chains of various degrees of complexity and singles." SudokuWiki's AIC page presents X-Cycles, XY-Chains, and colouring as special cases of one framework.
- Teachability: teachable as a concept ladder (colouring, then X-Chains, then XY-Chains, then AIC), but explanation length grows with chain length and reading chains takes practice. This is the enthusiast tier; AIC sits on the boundary to tier 5 (SudokuWiki files AIC under Extreme at position 32).
- Prevalence: about 6.5% of puzzles need this band (SudokuWiki's diabolical figure). Per technique: XY-Chain 11.8% of puzzles, AIC 5.6%, 3D Medusa 4.0%, Hidden UR 3.5%, X-Cycle 3.3%, Jellyfish 10 puzzles of 141,672.

Corrections: Jellyfish belongs here, not with X-Wing; SudokuWiki grades it Diabolical and it is nearly nonexistent in practice. The incidence article's own table draws tier borders differently from the solver page (it lists XY-Chain and X-Cycle under Tough), so SudokuWiki's tier labels wobble between his own pages; the solver order is the stable reference.

### Tier 5: exotic tail

Almost Locked Sets (ALS-XZ, ALS-XY-Wing, ALS Chains), Aligned Pair Exclusion, Death Blossom, Sue-de-Coq, finned and complex fish (Finned X-Wing/Swordfish, Franken, Mutant, Kraken), Exocet, Forcing Chains (Digit, Nishio, Cell, Unit, Quad), Forcing Nets, Pattern Overlay Method, Templates, Bowman's Bingo, brute force.

- Hint engine: each family needs bespoke machinery. ALS detection is combinatorial (all N-cell sets with N+1 candidates per house) plus restricted-common linking. Forcing chains/nets need branching implication trees, which are hard to render as a single hint. Exocet needs dedicated pattern code and has no Hodoku reference implementation. Templates and brute force are computer-only by the sources' own account.
- Teachability: mostly beyond a lesson format. Hodoku: "Templates are not meant for human players"; forcing nets "can be found manually only by very experienced players"; complex fish are "highly unlikely" finds for humans. SudokuWiki calls hand-tracing Bowman's Bingo "almost impossible". At most reference material, not lessons.
- Prevalence: about 4.0% of puzzles need the extreme band, and almost all of that is covered by the chains/forcing end. The named exotic patterns barely occur: of 141,672 puzzles, ALS 10, Sue-de-Coq 17, Pattern Overlay 17, Death Blossom 2, Exocet 2. Only 4 puzzles defeated SudokuWiki's whole list.

Corrections: SudokuWiki places Exocet at Extreme position 29, before AIC (32) and ALS (33), so it is not the very top of his ladder; its reputation as a hardest-puzzle technique comes from the forum literature, and Hodoku ignores it entirely. Finned fish placement disagrees between sources: Hodoku scores Finned X-Wing 130 (Hard band, next to plain X-Wing), SudokuWiki files finned fish under Extreme (30-31). APE is Diabolical on SudokuWiki while ALS proper is Extreme, so the ALS family straddles the tier 4/5 border.

## Coverage arithmetic

From the incidence study (random generation, grade unknown until after creation, so the sample is unbiased for that generator):

| Ceiling after tier | Cumulative puzzles covered |
|---|---|
| Tier 1 (singles) | 48.4% |
| Tier 2 (locked candidates, pairs, triples) | 66.0% |
| Tier 3 (patterns) | about 89.5% |
| Tier 4 (chains) | about 96.0% |
| Tier 5 (everything) | 100% minus 4 puzzles in 141,672 |

Caveats from the source: strategy counts overlap (Remote Pairs are a subset of XY-Chains, which are a subset of AICs); the solver order is one chosen "minimum path", and alternate solve paths exist; the generator's distribution is not the space of all minimal puzzles.

## Takeaways for the ceiling and curriculum decisions

1. A technique ceiling at the end of tier 4 (XY-Chains or AIC) covers about 96% of randomly generated puzzles. A tier 3 ceiling covers about 89.5%. Everything past that buys under 0.02% coverage per exotic technique at the highest engine cost.
2. The engine's cost cliff sits between tier 3 and tier 4: everything through tier 3 is bounded pattern search over a candidate grid; tier 4 requires a link graph and chain search plus chain rendering in the hint UI.
3. Curriculum order follows the tiers directly. Tier 1 needs no candidates and works as the opening lessons. Tier 2 is where the app teaches candidate notation. Tier 3 is the visual showcase tier. Tier 4 is the advanced track. Tier 5 is at most a "beyond this app" reference page.
4. Quads, jellyfish, and simple colouring are the three placements where the conventional folk grouping misleads: quads and jellyfish are harder and rarer than their subset/fish siblings suggest, and simple colouring is easier than its chain siblings suggest. Both sources agree on all three.
5. Tier labels are editorial, not canonical: Stuart calls his ordering a personal choice and his own pages draw the tough/diabolical border in two different places. Hodoku's score bands are configurable defaults. Any app-facing difficulty naming is free to define its own bands as long as the relative order holds.
