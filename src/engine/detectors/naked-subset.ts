import { allHouses, houseCells, sameCell } from "../board";
import type { Candidate, Digit, TechniqueId } from "../types";
import type { Detector } from "./detector";
import { combinations } from "./subsets";

/**
 * N cells of a house holding N candidates between them own those digits, so no
 * other cell of the house can take any of them.
 */
function nakedSubset(technique: TechniqueId, size: number): Detector {
  return {
    technique,
    tier: 2,
    detect(view) {
      for (const house of allHouses()) {
        const cells = houseCells(house).filter((cell) => {
          const count = view.candidatesAt(cell).length;
          return count >= 2 && count <= size;
        });
        if (cells.length < size) continue;
        for (const group of combinations(cells, size)) {
          const union = new Set<Digit>();
          for (const cell of group) {
            for (const digit of view.candidatesAt(cell)) union.add(digit);
          }
          if (union.size !== size) continue;
          const eliminations: Candidate[] = [];
          for (const cell of houseCells(house)) {
            if (group.some((member) => sameCell(member, cell))) continue;
            for (const digit of view.candidatesAt(cell)) {
              if (union.has(digit)) eliminations.push({ cell, digit });
            }
          }
          if (eliminations.length === 0) continue;
          const causeCandidates: Candidate[] = group.flatMap((cell) =>
            view.candidatesAt(cell).map((digit) => ({ cell, digit })),
          );
          return {
            technique,
            tier: 2,
            houses: [house],
            causeCells: group,
            causeCandidates,
            placements: [],
            eliminations,
          };
        }
      }
      return null;
    },
  };
}

export const nakedPair = nakedSubset("naked-pair", 2);
export const nakedTriple = nakedSubset("naked-triple", 3);
