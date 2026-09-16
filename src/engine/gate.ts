import type { Board } from "./board";
import { grade } from "./ladder";
import { hasUniqueSolution, solutionString } from "./solver";
import type { Difficulty, TechniqueId } from "./types";

export type GateRejection =
  | "no-solution"
  | "not-unique"
  | "not-ladder-solvable"
  | "wrong-difficulty";

export type GateResult =
  | { accepted: true; solution: string; hardestTechnique: TechniqueId }
  | { accepted: false; reason: GateRejection };

/**
 * The only gate on the shipped dataset. The pipeline runs it before it writes a
 * puzzle, so a puzzle that reaches a player has a unique solution, falls to the
 * ladder with no guessing, and earns the difficulty it claims.
 */
export function gate(board: Board, difficulty: Difficulty): GateResult {
  const solution = solutionString(board);
  if (!solution) {
    return { accepted: false, reason: "no-solution" };
  }
  if (!hasUniqueSolution(board)) {
    return { accepted: false, reason: "not-unique" };
  }

  const grading = grade(board);
  if (!grading.solved || !grading.hardestTechnique) {
    return { accepted: false, reason: "not-ladder-solvable" };
  }
  if (grading.difficulty !== difficulty) {
    return { accepted: false, reason: "wrong-difficulty" };
  }

  return {
    accepted: true,
    solution,
    hardestTechnique: grading.hardestTechnique,
  };
}
