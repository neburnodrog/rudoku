"use client";

import { useCallback, useEffect, useState } from "react";
import { difficultyLabel } from "@/config/difficulty";
import { loadFreePlayPool } from "@/data/pools";
import type { PuzzleRecord } from "@/data/puzzle";
import type { Difficulty } from "@/engine";
import {
  DEFAULT_SETTINGS,
  readProgress,
  settingsOf,
  solvedIds,
  updateProgress,
  withLastDifficulty,
  withPoolRecycled,
  type Settings,
} from "@/store/progress";
import { pickPuzzle } from "@/store/selection";
import { PlaySession } from "./play-session";

/** Random from the unsolved part of the pool. An exhausted pool resets its
 *  solved set here, which is the one place that knows the pick recycled. */
function serve(
  pool: readonly PuzzleRecord[],
  difficulty: Difficulty,
  avoid?: string,
): PuzzleRecord | null {
  const pick = pickPuzzle(pool, solvedIds(readProgress(), difficulty), { avoid });
  if (!pick) return null;
  if (pick.recycled) {
    updateProgress((progress) => withPoolRecycled(progress, difficulty));
  }
  return pick.record;
}

export function FreePlay({ difficulty }: { difficulty: Difficulty }) {
  const [pool, setPool] = useState<readonly PuzzleRecord[] | null>(null);
  const [record, setRecord] = useState<PuzzleRecord | null>(null);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [missing, setMissing] = useState(false);
  /** Counts servings, so a next puzzle remounts the session even when the pick
   *  lands on the record already on screen. */
  const [round, setRound] = useState(0);

  useEffect(() => {
    let live = true;

    loadFreePlayPool(difficulty).then(
      (loaded) => {
        if (!live) return;
        const served = serve(loaded, difficulty);
        // A difficulty with no pool is never remembered, or /play would send
        // the player back to the empty note on every visit.
        if (served !== null) {
          updateProgress((progress) => withLastDifficulty(progress, difficulty));
        }
        setSettings(settingsOf(readProgress()));
        setPool(loaded);
        setRecord(served);
        setMissing(served === null);
      },
      () => {
        if (live) setMissing(true);
      },
    );

    return () => {
      live = false;
    };
  }, [difficulty]);

  const onNext = useCallback(() => {
    if (!pool) return;
    setRecord(serve(pool, difficulty, record?.id));
    setRound((count) => count + 1);
  }, [pool, difficulty, record]);

  if (missing) {
    return (
      <p className="board-note">
        No {difficultyLabel(difficulty)} puzzles yet. The pool lands with the
        full dataset.
      </p>
    );
  }

  if (!record) {
    return <p className="board-note">Loading the {difficultyLabel(difficulty)} pool.</p>;
  }

  return (
    <PlaySession
      key={`${record.id}-${round}`}
      record={record}
      difficulty={difficulty}
      markMistakes={settings.mistakeFeedback}
      onNext={onNext}
    />
  );
}
