# Tier 3 single-digit patterns

Status: ready-for-agent
Type: task
Blocked by: 23

## Parent

[spec.md](../spec.md)

## What to build

The first half of the pattern tier: the quads and the single-digit patterns.

Detectors: naked quad, hidden quad, X-Wing, Swordfish, Skyscraper, 2-String Kite, Empty Rectangle, Simple Colouring.

The fish detectors fill `geometry` with the rectangle so the hint overlay can draw it. Grading now reaches Expert: a board requiring a tier 3 pattern grades Expert.

## Acceptance criteria

- [ ] Eight detectors registered on the ladder in tier order, after tier 2
- [ ] Fish detections carry rectangle geometry
- [ ] Per technique: one board where the ladder finds it first with the full detection asserted
- [ ] Per technique: one near-miss board where the pattern almost holds and the ladder does not report it
- [ ] A board requiring one of these grades as Expert
- [ ] No test imports an individual detector
- [ ] Tier 1 and tier 2 tests are unchanged

## Blocked by

- [23](23-tier-2-detectors.md)
