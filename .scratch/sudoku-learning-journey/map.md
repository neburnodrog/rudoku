# Sudoku learning journey

Label: wayfinder:map
Tracker: local markdown. Tickets are one file each under [issues/](issues/), research assets land under [research/](research/).

## Destination

A locked set of product and architecture decisions for a web sudoku app that teaches solving techniques through guided lessons and teaching hints in free play, from easy tiers up to a ceiling this map decides. The map is done when every ticket is closed and someone could write the spec or start building without guessing at any open call. Building the app is beyond this map.

## Notes

Settled during charting on 2026-09-06:

- Public, no accounts. Progress stays on the player's device (localStorage).
- The learning model is guided technique lessons plus a hint engine in free play. No mastery gating.
- Stack preference: Next.js and TypeScript on Vercel. The game itself stays client side.
- Build vs buy: prefer adopting existing libraries where licenses allow, even for core pieces like the solver and generator.
- A simple clean UI is a standing requirement, not a ticket.

Skills each session should consult: grilling and domain-modeling for grilling tickets, prototype for prototype tickets, research for research tickets. The glossary lives in [CONTEXT.md](../../CONTEXT.md); challenge it and update it as decisions land.

## Decisions so far

<!-- one line per closed ticket: - [ticket title](issues/NN-slug.md): one-line gist of the answer -->
- [Library survey: sudoku engines for JS and TS](issues/01-library-survey.md): adopt sudoku-core (MIT, pin 3.0.3) for generate/solve/uniqueness; no permissive full-ladder engine exists, so we build the technique-explaining hint engine, the hardest-technique rater, and a build-time generate-and-grade pipeline ourselves, with GPL HoDoKu-ts and MIT rustoku on the watch list.
- [Technique ladder](issues/02-technique-ladder.md): five tiers from singles to exotic; tier 4 chains cover ~96% of puzzles and the engine cost cliff sits at the tier 3/4 border where pattern search gives way to chain machinery.
- [License stance for engine code](issues/11-license-stance.md): GPL and AGPL may ship in the client bundle (permissive wins ties), build-time tools may use any license, own code is MIT; license no longer vetoes engines, so ticket 05 judges HoDoKu-ts and lisudoku-solver on merits against the survey's build-it-ourselves default.
- [Technique ceiling](issues/05-technique-ceiling.md): ceiling is tier 3 (patterns, ~89.5% coverage), one ladder for curriculum, hints, and grading; adopt sudoku-core for generate/uniqueness and build all tier 1-3 detectors ourselves; HoDoKu-ts and lisudoku-solver rejected on merits; tier 4 stays open behind the detector interface, plus a "beyond this app" reference page.
- [Free play experience](issues/03-free-play-experience.md) (amended 2026-09-12: auto-candidates and the board highlights became settings): manual pencil marks with an auto-candidates toggle; mistake feedback off by default with an opt-in immediate mode and an on-demand check; unlimited undo over all actions; always-on hideable timer; endless puzzles per tier plus a shared daily; completion shows stats and a next-puzzle CTA, no score or stars.
- [Board UI prototype](issues/04-board-ui-prototype.md) (amended 2026-09-12: peer, same-digit, and conflict highlighting became settings): the Workbench direction wins, board plus a side panel (stacking below on phones) with a Digit/Pencil mode switch, digit buttons carrying remaining counts, and erase; cell-first input, peer and same-digit highlighting, conflicts in red; paper ground, graphite ink, teal accent, Instrument Sans.
- [Hint experience](issues/06-hint-experience.md): hints live in the Workbench side panel with a four-stage reveal (nudge, technique, cells, full explanation); a hint never applies itself and hints are unlimited with a usage counter; hint anatomy (house glow, teal defining cells, struck red eliminations, SVG pattern overlay) proven against real techniques up to XY-Wing.
- [Curriculum plan](issues/07-curriculum-plan.md): 21 lessons in three chapters (Singles, Candidates and subsets, Patterns), one technique per lesson with combined quads, a candidate notation explainer, and the beyond-this-app page as epilogue; two worked examples and five practice puzzles per lesson (tier 1 one example, the explainer none); agent drafts the original prose during the build, past this map.
- [Lesson format](issues/08-lesson-format.md): one scrolling page per lesson; worked examples are demonstration steppers reusing the hint anatomy, no free input; practice puzzles are full puzzles in the free-play Workbench, all five open, replay keeps the best run; done = one practice solved (hinted solves count), derived from stored solved ids; the explainer and epilogue are never marked.
- [Client architecture and data model](issues/10-client-architecture.md): App Router static shell with client-island game pages; MDX lessons with colocated example data; synchronous pure engine on the main thread; Zustand reducer-style board store plus a thin app store; per-pool dynamic imports for the dataset; one versioned localStorage document with pure step migrations, a corrupt-data backup key, and per-context resume snapshots.
- [Board accessibility](issues/12-board-accessibility.md): fully screen-reader-playable board under WCAG 2.2 AA; ARIA grid with roving tabindex and a polite live region; a panel status line as the single text source for conflicts and hint stages; a colorblind mode toggle adding marks to conflict, same-digit, and hint states; 44px controls with cells exempt, a never-suppressed 2px focus outline, and prefers-reduced-motion honored.
- [Puzzle sourcing and grading](issues/09-puzzle-sourcing.md): offline pipeline, checked-in dataset; four difficulties (Easy naked singles, Medium hidden singles, Hard subsets, Expert patterns) under a strict tier-fit quality bar; three pools: 500 free-play puzzles per difficulty served random-unseen-then-recycle, a 730-puzzle Hard daily pool indexed by days-since-epoch modulo size, and 5 practice puzzles per lesson technique.
- [Keyboard controls and input vocabulary](issues/13-keyboard-and-input-vocabulary.md): two input states, entry (unnamed in UI) and annotation, one icon-only pencil toggle; Space toggles, Shift+digit inverts for one press, Tab never intercepted; Backspace/Delete/0 erase entry first; arrows no wrap, Shift+Arrows and Home/End jump to edges; Ctrl+Z undo, Ctrl+Shift+Z and Ctrl+Y redo with Cmd on Mac; H advances a hint and Escape dismisses; ? opens a shortcut sheet; keys fire page-wide except navigation; only grid edits enter history, toggles and hints are view state; panel gains undo and redo buttons.

- [Lesson URLs and SEO](issues/14-lesson-urls-and-seo.md): flat `/lessons/<slug>` with one `/lessons` index and no chapter routes; lowercase kebab slugs with `quads`, `2-string-kite`, `unique-rectangle`, `bug-plus-one`, `beyond` as the exceptions; practice puzzles at `/lessons/<slug>/practice/<n>` noindex with canonical to the lesson; `/play/<difficulty>` and `/daily` indexed; per lesson a title pattern, frontmatter description, canonical, Open Graph, LearningResource and BreadcrumbList JSON-LD, prev/next links, plus a build-time sitemap and robots.
- [App name and landing page](issues/15-app-name-and-landing-page.md): working name Rudoku (provisional, collides with an existing sudoku app, held in one config constant) served at sudoku.rubenkarlsson.com with nothing bought; `/` is a landing page with the tagline "Learn the techniques behind sudoku.", three cards (Lessons, Free play, Daily, with date and solved mark on daily and last-difficulty memory on free play) and a resume slot ordered daily snapshot, free-play snapshot, next undone lesson; no onboarding copy beyond the landing page.

## Not yet specified

Tickets 01 to 15 are closed as of 2026-09-11. No open tickets. No fog remains.

The last item of fog, whether the map hands off as is or a follow-up effort writes a build spec, is closed: the build spec lives at [spec.md](spec.md), labeled ready-for-agent.

## Out of scope

- Accounts and cross-device sync. Ruled out during charting; progress stays local.
- Mastery gating. Lessons are freely browsable in recommended order; nothing locks.
- Native or app-store apps. Responsive web only.
- Competitive features: leaderboards, multiplayer, race modes.
- Implementation itself. This map ends at locked decisions.
