# Free play routes end to end

Status: resolved
Type: task
Blocked by: 18, 19

## Parent

[spec.md](../spec.md)

## What to build

Free play as a real mode. The board from slice 18 now serves puzzles from the pool, on routes, with a timer and a completion screen.

Routes: `/play/easy`, `/play/medium`, `/play/hard`, `/play/expert`. `/play` redirects to the last played difficulty, or easy. Only the Easy pool exists at this point, so the other three routes render the page and report an empty pool rather than crashing.

Ordering picks at random from the difficulty's pool minus locally solved ids. When none remain, the solved set for that difficulty resets and the pool recycles.

A running timer counts the solve. On solve, a stats panel shows time, difficulty, and hints used, with a one-tap next puzzle at the same difficulty.

A check-board action reports whether the player is still on track, on demand. Mistake feedback that flags wrong digits immediately is off by default and reads its value from settings, even though the settings panel lands later.

Solved ids and per-solve stats go through a storage module. The full versioned document and its migrations land in slice 21, so keep the reads and writes behind one module now.

## Acceptance criteria

- [x] Four difficulty routes render the Workbench with a puzzle from that pool
- [x] `/play` redirects to the last played difficulty, or easy on a first visit
- [x] A served puzzle is never one the player already solved, until the pool exhausts
- [x] An exhausted pool resets its solved set and recycles rather than stopping
- [x] The timer runs during the solve and stops on completion
- [x] The completion panel shows time, difficulty, and hints used
- [x] Next puzzle serves a new grid at the same difficulty without navigation
- [x] Check board reports on-track state only when the player asks
- [x] Mistake feedback is off by default
- [x] Tests cover unseen-then-recycle selection at the store seam
- [x] A Playwright journey solves one free-play puzzle end to end

## Blocked by

- [18](18-board-store-and-workbench.md)
- [19](19-dataset-pipeline-and-easy-pool.md)

## Result

Done on 2026-09-16.

- `src/app/play/[difficulty]/page.tsx` builds the four routes through
  `generateStaticParams` with `dynamicParams` off, so only easy, medium, hard,
  and expert exist. `src/app/play/page.tsx` is a client page that reads the last
  played difficulty and replaces the URL with `/play/<difficulty>`, easy on a
  first visit. The choice lives on the device, so no static page can make it;
  the four links it renders are what a crawler and a player without JavaScript
  read instead. `/board` and its temporary puzzle are gone.
- `src/store/selection.ts` holds the pure pick: random from the pool minus the
  solved ids, `recycled: true` when nothing is left. The caller clears the
  solved set on a recycle, which keeps the pure function out of storage. It also
  takes the id just finished and skips it unless it is the only record left.
- `src/store/progress.ts` is the one module that touches localStorage. It holds
  the version, the last difficulty, free-play solved ids with per-solve stats,
  and the settings block. Corrupt data reads back as an empty document. Slice 21
  adds the migrations, the backup key, and the snapshots behind this same
  module.
- `src/components/play/free-play.tsx` loads the pool by dynamic import, serves a
  record, and reports an empty pool instead of throwing. Medium, hard, and
  expert have no pool module yet and land there.
- `src/components/play/play-session.tsx` runs one puzzle. It is keyed on the
  record id, so a next puzzle remounts it and the timer and solved state start
  clean with no navigation. Solved means the grid reads back as the record's
  solution, which is also what keeps a stale board from reading as solved before
  the new givens load.
- The panel gained a header, a footer, and `Check board`. The header carries the
  difficulty and the running timer, the footer the completion stats. Check
  reports through the status line and adds no history step, so it stays view
  state as the spec asks.
- Mistake feedback reads `settings.mistakeFeedback`, which defaults off. On, a
  wrong entry takes the conflict treatment and its accessible name gains
  "wrong". Slice 22 builds the control that turns it on.

Calls the ticket left open:

- The storage key is `sudoku-progress`. The working name never reaches it, so a
  rename cannot orphan progress. A test asserts that.
- The hint counter is a constant 0 until slice 27. It already sits in the stats
  and in the stored per-solve record, so that slice changes one value.
- The timer counts wall time from the first render of a session and freezes on
  the solve. The displayed time and the stored time are the same number, off by
  at most the 250ms tick.
- Playwright pins the served puzzle by seeding every other Easy id as solved, so
  a journey knows which grid it will meet without the app growing a test-only
  URL parameter.

Two review findings left open on purpose:

- `withPoolRecycled` clears a difficulty's whole free-play entry, which is both
  the solved-id set and the per-solve stats. A player who finishes all 500 Easy
  puzzles loses their Easy times and hint counts. The map decided the solved set
  resets on a recycle, and slice 21 owns the document schema and its migrations,
  so splitting a `seen` set from a `stats` map belongs there. Nothing reads the
  stats back yet.
- `scripts/generate-pool.ts` writes the partial run before it throws on the
  rejection limit, so a failed generation overwrites a good checked-in pool.
  That is slice 19 code and a dataset concern, not a free-play one.
