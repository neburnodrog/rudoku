import { boxIndexOf } from "../board";
import type { Detector } from "./detector";

export const nakedSingle: Detector = {
  technique: "naked-single",
  tier: 1,
  detect(view) {
    for (const cell of view.emptyCells()) {
      const candidates = view.candidatesAt(cell);
      if (candidates.length !== 1) continue;
      const digit = candidates[0];
      if (digit === undefined) continue;
      return {
        technique: "naked-single",
        tier: 1,
        houses: [{ kind: "box", index: boxIndexOf(cell) }],
        causeCells: [cell],
        causeCandidates: [{ cell, digit }],
        placements: [{ cell, digit }],
        eliminations: [],
      };
    }
    return null;
  },
};
