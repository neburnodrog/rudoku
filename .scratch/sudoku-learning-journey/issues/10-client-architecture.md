# Client architecture and data model

Type: grilling
Status: resolved
Blocked by: 03, 06, 08, 09

## Question

Lock the architecture that serves every decision above:

- Route and page structure: lessons as statically generated pages, the game as a client route?
- Where the solver runs: main thread or a web worker?
- State management for the board and the app.
- Static data layout for puzzles and lesson content.
- The local progress schema: what is stored, and how it survives schema changes.

This is the closing ticket. When it resolves, the destination is reached.

## Answer

Decided with the user on 2026-09-10. Note: tickets 12 (accessibility), 13 (keyboard), and 14 (lesson URLs) were added after this ticket was written, so closing it no longer closes the map.

### Routes and rendering

Next.js App Router, static shell with client islands. Lesson pages are statically generated at build from MDX; the boards inside them are client components. Game routes (free play, daily, practice) are client pages with no server data. No server code runs at request time; the app deploys as static output on Vercel.

### Engine placement

The engine (detector ladder, grading, hint search) runs on the main thread as synchronous pure functions. Tier 1 to 3 detectors on a 9x9 board finish in microseconds to low milliseconds; a web worker would add serialization and async plumbing for no felt gain. Purity is the contract: if tier 4 chains ever land, a worker wraps the same functions.

### State

Zustand with reducer-style actions. One board store holds the grid, annotations, selection, input state, and an undo stack of immutable snapshots; actions are pure functions testable without React. A thin app store holds settings. The engine reads board state directly through the store, outside React.

### Lesson content

One .mdx file per lesson: prose in Markdown, worked-example steppers and the practice set as embedded components. Worked-example step data lives in colocated JSON/TS next to each lesson's MDX. Compiled statically at build.

### Puzzle data

The checked-in dataset ships as JSON/TS modules per pool and difficulty (four free-play difficulty files, the daily pool, one practice file per technique). Each loads via dynamic import when the player enters that mode, so lesson readers never download puzzles. The build hashes and code-splits the chunks.

### Local progress schema

One versioned localStorage document behind a small storage module:

- Fields: version, free play (solved ids plus per-solve stats per difficulty), daily (solved dates plus stats), lessons (solved practice ids plus stats), settings, and snapshots.
- Migrations are pure functions stepping version n to n+1, run at load. Unreadable or corrupt data falls back to an empty document; the old blob is kept under a backup key.
- Resume per context: one snapshot per game context (free play per difficulty, the daily, each practice puzzle) holding grid, annotations, elapsed time, and hint counter. The undo stack is not persisted. Snapshots live inside the same document; writes debounce at about one second and flush on pagehide.
