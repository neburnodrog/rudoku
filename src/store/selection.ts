import type { PuzzleRecord } from "@/data/puzzle";

export type Selection = {
  record: PuzzleRecord;
  /** True when every puzzle was solved, so the caller clears the solved set. */
  recycled: boolean;
};

export type PickOptions = {
  random?: () => number;
  /** The puzzle just finished. Skipped unless it is the only one left. */
  avoid?: string;
};

/**
 * Random from the pool minus the solved ids. An exhausted pool recycles: the
 * caller resets the solved set when `recycled` comes back true.
 */
export function pickPuzzle(
  pool: readonly PuzzleRecord[],
  solved: ReadonlySet<string>,
  options: PickOptions = {},
): Selection | null {
  const { random = Math.random, avoid } = options;
  if (pool.length === 0) return null;

  const unseen = pool.filter((candidate) => !solved.has(candidate.id));
  const recycled = unseen.length === 0;
  const source = recycled ? pool : unseen;
  const choices =
    source.length > 1
      ? source.filter((candidate) => candidate.id !== avoid)
      : source;

  const index = Math.min(choices.length - 1, Math.floor(random() * choices.length));
  const record = choices[index];
  if (!record) return null;
  return { record, recycled };
}
