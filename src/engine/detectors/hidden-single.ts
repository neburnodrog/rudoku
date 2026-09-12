import { DIGITS, allHouses, houseCells } from "../board";
import type { Detector } from "./detector";

export const hiddenSingle: Detector = {
  technique: "hidden-single",
  tier: 1,
  detect(view) {
    for (const house of allHouses()) {
      const cells = houseCells(house);
      for (const digit of DIGITS) {
        if (cells.some((cell) => view.digitAt(cell) === digit)) continue;
        const homes = cells.filter((cell) =>
          view.candidatesAt(cell).includes(digit),
        );
        if (homes.length !== 1) continue;
        const target = homes[0];
        if (!target) continue;
        return {
          technique: "hidden-single",
          tier: 1,
          houses: [house],
          causeCells: [target],
          causeCandidates: [{ cell: target, digit }],
          placements: [{ cell: target, digit }],
          eliminations: [],
        };
      }
    }
    return null;
  },
};
