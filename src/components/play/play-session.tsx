"use client";

import { useEffect, useMemo, useRef } from "react";
import { Workbench } from "@/components/board/workbench";
import { difficultyLabel } from "@/config/difficulty";
import type { PuzzleRecord } from "@/data/puzzle";
import type { Difficulty } from "@/engine";
import { entriesString, savedGrid } from "@/store/board-state";
import { useBoardStore } from "@/store/board-store";
import { createDebouncedWriter, type DebouncedWriter } from "@/store/persist";
import { useSettings } from "@/store/use-settings";
import {
  updateProgress,
  withSnapshot,
  withSolve,
  withoutSnapshot,
  type Snapshot,
} from "@/store/progress";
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
  context,
  resumed,
  onNext,
}: {
  record: PuzzleRecord;
  difficulty: Difficulty;
  /** Storage key for this game context, from `freePlayContext` and friends. */
  context: string;
  /** The unfinished grid this session picks back up, if there is one. */
  resumed: Snapshot | null;
  onNext: () => void;
}) {
  const { timer } = useSettings();
  const solved = useBoardStore(
    (state) => entriesString(state) === record.solution,
  );
  const seconds = useElapsed(!solved, resumed?.seconds ?? 0);
  const recorded = useRef(false);
  const writer = useRef<DebouncedWriter | null>(null);

  const saved = useMemo(
    () =>
      resumed === null
        ? undefined
        : { entries: resumed.entries, annotations: resumed.annotations },
    [resumed],
  );

  // The write reads the live store and the live timer, so the writer itself is
  // built once per puzzle and never needs rebuilding as either changes. This
  // effect is declared first, so the two below it see current values.
  const latest = useRef({ seconds: resumed?.seconds ?? 0, solved: false });

  useEffect(() => {
    latest.current = { seconds, solved };
  }, [seconds, solved]);

  useEffect(() => {
    const pending = createDebouncedWriter(() => {
      if (latest.current.solved) return;
      updateProgress((progress) =>
        withSnapshot(progress, context, {
          puzzleId: record.id,
          givens: record.givens,
          ...savedGrid(useBoardStore.getState()),
          seconds: latest.current.seconds,
          hints: HINTS_USED,
        }),
      );
    });
    writer.current = pending;

    const unsubscribe = useBoardStore.subscribe(pending.schedule);
    const flush = () => pending.flush();
    window.addEventListener("pagehide", flush);

    return () => {
      unsubscribe();
      window.removeEventListener("pagehide", flush);
      pending.cancel();
      writer.current = null;
    };
  }, [context, record.id, record.givens]);

  // A tab left open on an untouched board still owes the clock to storage.
  useEffect(() => {
    if (!solved) writer.current?.schedule();
  }, [seconds, solved]);

  useEffect(() => {
    if (!solved || recorded.current) return;
    recorded.current = true;
    writer.current?.cancel();
    updateProgress((progress) =>
      withoutSnapshot(
        withSolve(progress, difficulty, record.id, {
          seconds,
          hints: HINTS_USED,
        }),
        context,
      ),
    );
  }, [solved, seconds, difficulty, record.id, context]);

  return (
    <Workbench
      givens={record.givens}
      solution={record.solution}
      saved={saved}
      panelHeader={
        <div className="panel-meta">
          <p>{difficultyLabel(difficulty)}</p>
          {timer ? <p className="panel-timer">{formatElapsed(seconds)}</p> : null}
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
