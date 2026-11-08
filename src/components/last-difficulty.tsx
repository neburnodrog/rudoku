"use client";

import { difficultyLabel } from "@/config/difficulty";
import { useProgress } from "@/store/use-progress";

/** The Free play card's meta line. Nothing played yet reads as nothing. */
export function LastDifficulty() {
  const difficulty = useProgress()?.lastDifficulty ?? null;

  if (difficulty === null) return null;
  return <>Last played: {difficultyLabel(difficulty)}</>;
}
