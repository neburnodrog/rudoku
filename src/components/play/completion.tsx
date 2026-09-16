"use client";

import { difficultyLabel } from "@/config/difficulty";
import type { Difficulty } from "@/engine";
import { formatElapsed } from "./elapsed";

export function Completion({
  difficulty,
  seconds,
  hints,
  onNext,
}: {
  difficulty: Difficulty;
  seconds: number;
  hints: number;
  onNext: () => void;
}) {
  return (
    <section aria-label="Solved" className="completion">
      <h2 className="completion-title">Solved</h2>
      <dl className="completion-stats">
        <dt>Time</dt>
        <dd>{formatElapsed(seconds)}</dd>
        <dt>Difficulty</dt>
        <dd>{difficultyLabel(difficulty)}</dd>
        <dt>Hints used</dt>
        <dd>{hints}</dd>
      </dl>
      <button type="button" className="panel-wide" onClick={onNext}>
        Next puzzle
      </button>
    </section>
  );
}
