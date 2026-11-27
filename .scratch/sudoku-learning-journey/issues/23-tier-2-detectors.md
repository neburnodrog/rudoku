# Tier 2 detectors

Status: resolved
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

- [x] Six detectors registered on the ladder in tier order, after tier 1
- [x] Per technique: one board where the ladder finds it first with the full detection asserted
- [x] Per technique: one near-miss board where the pattern almost holds and the ladder does not report it
- [x] A board requiring a subset grades as Hard
- [x] A board falling to singles does not grade as Hard
- [x] No test imports an individual detector
- [x] Tier 1 tests are unchanged, except two that assumed the ladder ended at tier 1

## Blocked by

- [17](17-engine-ladder-tier-1.md)

## Answer

Six detectors ship behind the existing `Detector` interface, registered on the
ladder after tier 1 in `TECHNIQUES` rank order: pointing, claiming, naked pair,
hidden pair, naked triple, hidden triple. `intersections.ts` holds pointing and
claiming, `naked-subset.ts` and `hidden-subset.ts` each build their pair and
triple from one size-parameterised factory, `subsets.ts` holds the shared
combination and house helpers. Every tier 2 detection places nothing and
reports at least one elimination.

Grading needed no change: `techniques.ts` already mapped every tier 2 technique
to `hard`, so a board requiring a subset now grades Hard and a board falling to
singles still grades Easy or Medium.

Two findings changed the test plan.

Triples never appear as the ladder's first move on a clean board. A scan of 405
carved puzzles found pointing 357 times, naked pair 18, claiming 14, hidden pair
7, and both triples zero: pointing or a pair almost always applies first. Both
triples only surface mid-solve, after earlier eliminations. `findNextMove`
already takes an elimination set, so the hidden triple fixture passes one and
the test still runs through the ladder, never a detector. `HIDDEN_TRIPLE_ELIMINATIONS`
in the fixture file records that state.

A near-miss test only means something when the ladder reaches that rung. A board
where the ladder reports pointing proves nothing about the hidden triple
detector, because the ladder returns before it runs. Each near-miss fixture
therefore sits on a board where the reported technique ranks later than the
technique under test, or where the ladder reports nothing at all. The three
later rungs share `tierTwoStuck`, a position past every tier 1 and tier 2
technique whose row 3 carries each subset one cell short.

Two tier 1 tests changed, both because they used `tierOneStuck` to assert the
ladder returned null. That board is tier 1 stuck, not ladder stuck: pointing
applies to it. One now asserts the detection is tier 2 rather than a hidden
single; the other moved to `tierTwoStuck`. No tier 1 assertion about a tier 1
technique changed.

178 tests pass, typecheck and lint clean.
