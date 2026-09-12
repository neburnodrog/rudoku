# Tier 2 detectors

Status: ready-for-agent
Type: task
Blocked by: 17

## Parent

[spec.md](../spec.md)

## What to build

The subset tier, behind the same detector interface as tier 1.

Detectors: pointing, claiming, naked pair, naked triple, hidden pair, hidden triple.

Each returns a full detection: technique, tier, houses, cause cells, cause candidates, eliminations. Tier 2 detectors eliminate candidates and place nothing.

Grading now separates Hard from Medium. Hard requires at least one tier 2 subset technique.

## Acceptance criteria

- [ ] Six detectors registered on the ladder in tier order, after tier 1
- [ ] Per technique: one board where the ladder finds it first with the full detection asserted
- [ ] Per technique: one near-miss board where the pattern almost holds and the ladder does not report it
- [ ] A board requiring a subset grades as Hard
- [ ] A board falling to singles does not grade as Hard
- [ ] No test imports an individual detector
- [ ] Tier 1 tests are unchanged

## Blocked by

- [17](17-engine-ladder-tier-1.md)
