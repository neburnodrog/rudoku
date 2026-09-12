import type { BoardView } from "../board";
import type { Detection, TechniqueId, Tier } from "../types";

/**
 * One interface for all 21 techniques. A tier 4 detector later adds a file
 * here and changes no existing caller.
 */
export type Detector = {
  technique: TechniqueId;
  tier: Tier;
  detect(view: BoardView): Detection | null;
};
