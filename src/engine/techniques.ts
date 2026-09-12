import type { Difficulty, TechniqueId, Tier } from "./types";

export type TechniqueMeta = {
  id: TechniqueId;
  tier: Tier;
  /** The difficulty a puzzle earns when this is the hardest technique it needs. */
  difficulty: Difficulty;
};

/** Ladder order. Rank is the index, so "hardest technique used" is a max. */
export const TECHNIQUES: readonly TechniqueMeta[] = [
  { id: "full-house", tier: 1, difficulty: "easy" },
  { id: "naked-single", tier: 1, difficulty: "easy" },
  { id: "hidden-single", tier: 1, difficulty: "medium" },
  { id: "pointing", tier: 2, difficulty: "hard" },
  { id: "claiming", tier: 2, difficulty: "hard" },
  { id: "naked-pair", tier: 2, difficulty: "hard" },
  { id: "hidden-pair", tier: 2, difficulty: "hard" },
  { id: "naked-triple", tier: 2, difficulty: "hard" },
  { id: "hidden-triple", tier: 2, difficulty: "hard" },
  { id: "naked-quad", tier: 3, difficulty: "expert" },
  { id: "hidden-quad", tier: 3, difficulty: "expert" },
  { id: "x-wing", tier: 3, difficulty: "expert" },
  { id: "swordfish", tier: 3, difficulty: "expert" },
  { id: "skyscraper", tier: 3, difficulty: "expert" },
  { id: "2-string-kite", tier: 3, difficulty: "expert" },
  { id: "empty-rectangle", tier: 3, difficulty: "expert" },
  { id: "simple-colouring", tier: 3, difficulty: "expert" },
  { id: "xy-wing", tier: 3, difficulty: "expert" },
  { id: "xyz-wing", tier: 3, difficulty: "expert" },
  { id: "w-wing", tier: 3, difficulty: "expert" },
  { id: "unique-rectangle", tier: 3, difficulty: "expert" },
  { id: "bug-plus-one", tier: 3, difficulty: "expert" },
];

const BY_ID = new Map(TECHNIQUES.map((meta) => [meta.id, meta]));

export function techniqueMeta(id: TechniqueId): TechniqueMeta {
  const meta = BY_ID.get(id);
  if (!meta) throw new Error(`Unknown technique "${id}".`);
  return meta;
}

export function techniqueRank(id: TechniqueId): number {
  return TECHNIQUES.findIndex((meta) => meta.id === id);
}
