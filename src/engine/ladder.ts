import {
  createView,
  eliminationKey,
  withPlacement,
  type Board,
} from "./board";
import { fullHouse } from "./detectors/full-house";
import { hiddenPair, hiddenTriple } from "./detectors/hidden-subset";
import { hiddenSingle } from "./detectors/hidden-single";
import { claiming, pointing } from "./detectors/intersections";
import { nakedPair, nakedTriple } from "./detectors/naked-subset";
import { nakedSingle } from "./detectors/naked-single";
import type { Detector } from "./detectors/detector";
import { techniqueMeta, techniqueRank } from "./techniques";
import type { Detection, Difficulty, TechniqueId } from "./types";

/** Tier order. The ladder returns the first detection, so the cheapest
 *  technique that explains the board is always the one a player is shown. */
const LADDER: readonly Detector[] = [
  fullHouse,
  nakedSingle,
  hiddenSingle,
  pointing,
  claiming,
  nakedPair,
  hiddenPair,
  nakedTriple,
  hiddenTriple,
];

export function findNextMove(
  board: Board,
  eliminated: ReadonlySet<string> = new Set(),
): Detection | null {
  const view = createView(board, eliminated);
  for (const detector of LADDER) {
    const detection = detector.detect(view);
    if (detection) return detection;
  }
  return null;
}

export type Grading = {
  solved: boolean;
  hardestTechnique: TechniqueId | null;
  difficulty: Difficulty | null;
  techniquesUsed: TechniqueId[];
};

/** Solves the board with the ladder alone and reports the hardest technique it
 *  needed. A board the ladder cannot finish grades as unsolved. */
export function grade(board: Board): Grading {
  let current = board;
  const eliminated = new Set<string>();
  const used = new Set<TechniqueId>();

  for (;;) {
    const view = createView(current, eliminated);
    if (view.isSolved()) break;
    const detection = findNextMove(current, eliminated);
    if (!detection) break;
    if (detection.placements.length === 0 && detection.eliminations.length === 0) {
      break;
    }
    used.add(detection.technique);
    for (const elimination of detection.eliminations) {
      eliminated.add(eliminationKey(elimination.cell, elimination.digit));
    }
    for (const placement of detection.placements) {
      current = withPlacement(current, placement);
    }
  }

  const solved = createView(current).isSolved();
  const techniquesUsed = [...used].sort(
    (a, b) => techniqueRank(a) - techniqueRank(b),
  );
  const hardestTechnique = techniquesUsed.at(-1) ?? null;

  return {
    solved,
    hardestTechnique,
    difficulty:
      solved && hardestTechnique ? techniqueMeta(hardestTechnique).difficulty : null,
    techniquesUsed,
  };
}
