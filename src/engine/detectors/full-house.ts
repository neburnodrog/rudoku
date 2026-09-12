import { DIGITS, allHouses, houseCells } from "../board";
import type { Digit } from "../types";
import type { Detector } from "./detector";

export const fullHouse: Detector = {
  technique: "full-house",
  tier: 1,
  detect(view) {
    for (const house of allHouses()) {
      const cells = houseCells(house);
      const empty = cells.filter((cell) => view.digitAt(cell) === null);
      if (empty.length !== 1) continue;
      const target = empty[0];
      if (!target) continue;
      const placed = new Set<Digit>();
      for (const cell of cells) {
        const digit = view.digitAt(cell);
        if (digit !== null) placed.add(digit);
      }
      const missing = DIGITS.find((digit) => !placed.has(digit));
      if (missing === undefined) continue;
      return {
        technique: "full-house",
        tier: 1,
        houses: [house],
        causeCells: [target],
        causeCandidates: [{ cell: target, digit: missing }],
        placements: [{ cell: target, digit: missing }],
        eliminations: [],
      };
    }
    return null;
  },
};
