# Daily puzzle

Status: ready-for-agent
Type: task
Blocked by: 21, 26

## Parent

[spec.md](../spec.md)

## What to build

One shared Hard puzzle per date, with no server and no account.

`/daily` serves today's puzzle only. There are no dated URLs and no archive. The day index is days since a fixed epoch modulo pool size, so every player on a date gets the same grid.

A local streak counts consecutive daily completions. The daily has its own snapshot, so an unfinished daily survives a reload and the player can finish it later in the day.

The landing page Daily card shows today's date and a solved mark. The resume slot now prefers the daily snapshot over the free-play snapshot.

## Acceptance criteria

- [ ] `/daily` serves the puzzle for today's date from the daily pool
- [ ] The same date yields the same puzzle on any device with no login
- [ ] The day index is computed from a fixed epoch and does not change when the app redeploys
- [ ] A local streak increments on completion and resets on a missed day
- [ ] An unfinished daily survives a reload
- [ ] The Daily card shows today's date and a solved mark once solved
- [ ] The resume slot prefers the daily snapshot over the free-play snapshot
- [ ] Tests cover the daily index calculation across an epoch boundary
- [ ] A Playwright journey solves one daily puzzle

## Blocked by

- [21](21-progress-storage-and-snapshots.md)
- [26](26-full-dataset.md)
