import type { Difficulty, TechniqueId } from "@/engine";

/** One shipped puzzle. Written by the offline pipeline, read by the game. */
export type PuzzleRecord = {
  id: string;
  /** 81 characters, digits with "." for empty. */
  givens: string;
  /** 81 digits. */
  solution: string;
  difficulty: Difficulty;
  /** What the ladder needed to finish it. Drives the difficulty. */
  hardestTechnique: TechniqueId;
};
