# License stance for engine code

Type: grilling
Status: resolved
Blocked by: none

## Question

Is copyleft acceptable for this app's engine dependencies? The [Library survey](01-library-survey.md) found no permissively licensed, browser-ready engine that covers the full technique ladder with teaching-grade step explanations, so the answer decides how much we build:

- Permissive only: adopt sudoku-core (MIT) and build the hint engine, rater, and grading pipeline ourselves. The survey's default recommendation.
- GPL acceptable: HoDoKu-ts (GPL-3.0, experimental TS port, full ladder including chains and ALS) could replace most of that build effort, at the cost of publishing the app's source under GPL.
- AGPL acceptable: lisudoku-solver is the only prebuilt WASM step engine on npm.

The app is free and public with no accounts, so copyleft may cost nothing in practice. Decide the stance and record what it commits us to. The outcome feeds the [Technique ceiling](05-technique-ceiling.md) directly.

## Answer

Decided with the user on 2026-09-06.

Copyleft is acceptable. GPL-3.0 and AGPL-3.0 dependencies may ship in the client bundle. License is no longer a veto on engine choices; when a permissive and a copyleft option are comparable on merits, take the permissive one. Build-time tooling may use any license, because the generate-and-grade pipeline ships only its output and copyleft does not reach through a program to its output. The user's own code carries MIT headers; a bundle that contains a GPL or AGPL dependency ships under that dependency's terms as a whole.

Grounding facts from the conversation: the project is personal with no employer claim, it stays free and open permanently, and the repo will be public regardless of license. On those facts copyleft costs nothing the user was not already giving away.

What this commits us to:

- Tagged releases in the public repo match production deploys, so anyone who receives the minified bundle can get its corresponding source.
- License texts and copyright notices for every shipped dependency travel with the app.
- A public repo satisfies AGPL section 13 the same way for a client-side app. Revisit if engine logic ever moves server side.
- Accepting a license is not adopting a library. HoDoKu-ts and lisudoku-solver still have to pass [Technique ceiling](05-technique-ceiling.md) on merits: maturity, maintenance, correctness.
- sudokuwiki.org stays spec only. We never copy its code or prose; reimplementing the techniques it documents is legal.

Effect on the survey: the build-it-ourselves default no longer follows from license. Ticket 05 weighs HoDoKu-ts and lisudoku-solver against building on sudoku-core, on merits alone.
