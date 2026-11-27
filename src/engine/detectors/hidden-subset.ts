import { allHouses } from "../board";
import type { Candidate, CellRef, Digit, TechniqueId } from "../types";
import type { Detector } from "./detector";
import { combinations, homesFor, openDigits } from "./subsets";

function cellKey(cell: CellRef): number {
  return cell.row * 9 + cell.col;
}

/**
 * N digits of a house that fit in only N cells between them fill those cells,
 * so every other candidate in those cells goes.
 */
function hiddenSubset(technique: TechniqueId, size: number): Detector {
  return {
    technique,
    tier: 2,
    detect(view) {
      for (const house of allHouses()) {
        const digits = openDigits(view, house).filter((digit) => {
          const count = homesFor(view, house, digit).length;
          return count >= 2 && count <= size;
        });
        if (digits.length < size) continue;
        for (const group of combinations(digits, size)) {
          const cells = new Map<number, CellRef>();
          for (const digit of group) {
            for (const cell of homesFor(view, house, digit)) {
              cells.set(cellKey(cell), cell);
            }
          }
          if (cells.size !== size) continue;
          const members = [...cells.values()].sort(
            (a, b) => cellKey(a) - cellKey(b),
          );
          const kept = new Set<Digit>(group);
          const eliminations: Candidate[] = [];
          for (const cell of members) {
            for (const digit of view.candidatesAt(cell)) {
              if (!kept.has(digit)) eliminations.push({ cell, digit });
            }
          }
          if (eliminations.length === 0) continue;
          const causeCandidates: Candidate[] = members.flatMap((cell) =>
            group
              .filter((digit) => view.candidatesAt(cell).includes(digit))
              .map((digit) => ({ cell, digit })),
          );
          return {
            technique,
            tier: 2,
            houses: [house],
            causeCells: members,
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

export const hiddenPair = hiddenSubset("hidden-pair", 2);
export const hiddenTriple = hiddenSubset("hidden-triple", 3);
