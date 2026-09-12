# Tier 3 wings and uniqueness

Status: ready-for-agent
Type: task
Blocked by: 24

## Parent

[spec.md](../spec.md)

## What to build

The second half of the pattern tier, which completes the ceiling.

Detectors: XY-Wing, XYZ-Wing, W-Wing, Unique Rectangle type 1, BUG+1.

Wing detections fill `geometry` with the pivot-to-pincer shape, and mark the pivot so the hint anatomy can draw a heavier ring on it. BUG+1 places a digit rather than eliminating.

Tier 4 chains stay out of scope. New detectors go behind the same interface later, so change no interface here.

## Acceptance criteria

- [ ] Five detectors registered on the ladder in tier order, completing tier 3
- [ ] Wing detections carry pivot-to-pincer geometry with the pivot identified
- [ ] BUG+1 returns a placement
- [ ] Per technique: one board where the ladder finds it first with the full detection asserted
- [ ] Per technique: one near-miss board where the pattern almost holds and the ladder does not report it
- [ ] The detector interface is unchanged from slice 17
- [ ] All 21 techniques are reachable through the one ladder entry point

## Blocked by

- [24](24-tier-3-single-digit-patterns.md)
