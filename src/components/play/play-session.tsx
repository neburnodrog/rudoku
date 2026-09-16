"use client";

import { useEffect, useRef } from "react";
import { Workbench } from "@/components/board/workbench";
import { difficultyLabel } from "@/config/difficulty";
import type { PuzzleRecord } from "@/data/puzzle";
import type { Difficulty } from "@/engine";
import { entriesString } from "@/store/board-state";
import { useBoardStore } from "@/store/board-store";
import { updateProgress, withSolve } from "@/store/progress";
import { Completion } from "./completion";
import { formatElapsed, useElapsed } from "./elapsed";

/** Hints land in slice 27. The counter is already in the stats it feeds. */
const HINTS_USED = 0;

/**
 * One puzzle from first selection to solved. The caller remounts it per record,
 * so the timer and the solved state start clean on every puzzle.
 */
export function PlaySession({
  record,
  difficulty,
  markMistakes,
  onNext,
}: {
  record: PuzzleRecord;
  difficulty: Difficulty;
  markMistakes: boolean;
  onNext: () => void;
}) {
  const solved = useBoardStore(
    (state) => entriesString(state) === record.solution,
  );
  const seconds = useElapsed(!solved);
  const recorded = useRef(false);

  useEffect(() => {
    if (!solved || recorded.current) return;
    recorded.current = true;
    updateProgress((progress) =>
      withSolve(progress, difficulty, record.id, {
        seconds,
        hints: HINTS_USED,
      }),
    );
  }, [solved, seconds, difficulty, record.id]);

  return (
    <Workbench
      givens={record.givens}
      solution={record.solution}
      markMistakes={markMistakes}
      panelHeader={
        <div className="panel-meta">
          <p>{difficultyLabel(difficulty)}</p>
          <p className="panel-timer">{formatElapsed(seconds)}</p>
        </div>
      }
      panelFooter={
        solved ? (
          <Completion
            difficulty={difficulty}
            seconds={seconds}
            hints={HINTS_USED}
            onNext={onNext}
          />
        ) : null
      }
    />
  );
}
