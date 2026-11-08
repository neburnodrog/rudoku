# Progress storage, snapshots, and the resume slot

Status: resolved
Type: task
Blocked by: 20

## Parent

[spec.md](../spec.md)

## What to build

Progress that survives a reload, and the landing page resume slot that reads it.

One versioned localStorage document behind a small storage module. Fields: version, free play solved ids with per-solve stats per difficulty, daily solved dates with stats, lessons solved practice ids with stats, settings, and snapshots. There are no accounts.

Migrations are pure functions stepping version n to n+1, run at load. Unreadable or corrupt data falls back to an empty document, and the old blob is kept under a backup key.

One snapshot per game context: free play per difficulty, the daily, and each practice puzzle. A snapshot holds grid, annotations, elapsed time, and hint counter. History is not persisted. Writes debounce at about one second and flush on pagehide.

The landing page resume slot now derives its one link: the daily snapshot if any, else the free-play snapshot, else the next undone lesson. A player with no progress gets the first lesson. A player who has done everything gets no slot at all rather than a dead link. The Free play card remembers the last difficulty.

Lesson and daily contexts do not exist yet, so their branches read empty state and the slot falls through to the free-play snapshot.

## Acceptance criteria

- [x] An unfinished free play puzzle survives a reload with grid, annotations, elapsed time, and hint counter intact
- [x] The undo stack is not persisted
- [x] Writes debounce at about one second and flush on pagehide
- [x] A document written by an older version loads through migrations with progress intact
- [x] Corrupt stored data starts the app clean and keeps the old blob under a backup key
- [x] The resume slot prefers the daily snapshot, then the free-play snapshot, then the next undone lesson
- [x] The resume slot renders nothing when no branch applies
- [x] The Free play card shows the last played difficulty
- [x] Tests cover migrations from each version to the next, corrupt-data fallback, and snapshot round-trip
- [x] A Playwright journey reloads mid-puzzle and resumes

## Blocked by

- [20](20-free-play-routes.md)

## Answer

Done. `pnpm lint`, `pnpm typecheck`, 150 unit tests, and 20 Playwright tests pass.

What landed:

- `src/store/progress.ts` holds version 2 of the document: `freePlay` per
  difficulty, `daily`, `lessons`, `settings`, and `snapshots`. `MIGRATIONS` is a
  map from the version a step reads to the pure function that writes the next
  one, run in order at load.
- A version this build cannot read, a missing version, a non-object, or
  unparseable JSON all count as corrupt: the raw blob moves to
  `sudoku-progress-corrupt`, the live key is removed, and the app starts on an
  empty document.
- A snapshot is `{ puzzleId, givens, entries, annotations, seconds, hints }`,
  keyed by game context (`free:<difficulty>`, `daily:<date>`). Annotations
  serialize as 81 comma-separated digit groups. No history is stored.
- `src/store/persist.ts` is the trailing-edge coalescing writer: the first
  request opens a one-second window and every request inside it rides along.
  `PlaySession` schedules on each store change and on each tick of the clock,
  and flushes on `pagehide`.
- `src/store/resume.ts` derives the one landing-page link, and
  `src/store/use-progress.ts` feeds it to React through
  `useSyncExternalStore`, so the server renders the spacer and no effect sets
  state.

Calls the ticket left open:

- The version 1 to 2 migration splits each difficulty's id-to-stats map into
  `{ seen, stats }`. This closes the finding slice 20 handed over: a pool
  recycle now clears `seen` and keeps every time the player ever posted.
  Nothing reads `stats` back yet.
- `LESSONS` in `src/config/lessons.ts` is empty, so the lesson branch of the
  resume slot finds nothing and a player with no progress gets no slot rather
  than a link to a page that does not exist. Slice 29 fills the list and the
  branch starts working; `resume.test.ts` already covers it against a stub
  list.
- The daily context key is the player's local date, so the puzzle turns over
  when their date does. Slice 28 owns the pool index that reads it.
- The elapsed clock resumes by backdating its start by the stored seconds, so
  time spent away from the tab does not count. Only whole seconds survive.
- `e2e/pool.ts` seeds a version 1 document and writes only when storage is
  empty. A reload inside a journey therefore keeps what the journey wrote, and
  every free-play journey exercises the migration on the way in.
- The glossary gained **Game context**, the term the Snapshot entry already
  leaned on.
