# Progress storage, snapshots, and the resume slot

Status: ready-for-agent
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

- [ ] An unfinished free play puzzle survives a reload with grid, annotations, elapsed time, and hint counter intact
- [ ] The undo stack is not persisted
- [ ] Writes debounce at about one second and flush on pagehide
- [ ] A document written by an older version loads through migrations with progress intact
- [ ] Corrupt stored data starts the app clean and keeps the old blob under a backup key
- [ ] The resume slot prefers the daily snapshot, then the free-play snapshot, then the next undone lesson
- [ ] The resume slot renders nothing when no branch applies
- [ ] The Free play card shows the last played difficulty
- [ ] Tests cover migrations from each version to the next, corrupt-data fallback, and snapshot round-trip
- [ ] A Playwright journey reloads mid-puzzle and resumes

## Blocked by

- [20](20-free-play-routes.md)
