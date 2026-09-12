export type Digit = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type Tier = 1 | 2 | 3;

/** The full ladder. Tiers 2 and 3 are vocabulary here before they are code. */
export type TechniqueId =
  | "full-house"
  | "naked-single"
  | "hidden-single"
  | "pointing"
  | "claiming"
  | "naked-pair"
  | "naked-triple"
  | "hidden-pair"
  | "hidden-triple"
  | "naked-quad"
  | "hidden-quad"
  | "x-wing"
  | "swordfish"
  | "skyscraper"
  | "2-string-kite"
  | "empty-rectangle"
  | "simple-colouring"
  | "xy-wing"
  | "xyz-wing"
  | "w-wing"
  | "unique-rectangle"
  | "bug-plus-one";

export type CellRef = {
  /** 0 to 8, top to bottom. */
  row: number;
  /** 0 to 8, left to right. */
  col: number;
};

export type HouseKind = "row" | "column" | "box";

export type HouseRef = {
  kind: HouseKind;
  /** 0 to 8. Boxes count left to right, then top to bottom. */
  index: number;
};

export type Candidate = {
  cell: CellRef;
  digit: Digit;
};

export type Placement = {
  cell: CellRef;
  digit: Digit;
};

export type PatternGeometry =
  | { kind: "rectangle"; corners: CellRef[] }
  | { kind: "pivot-pincer"; pivot: CellRef; pincers: CellRef[] };

/**
 * The contract between every detector and every consumer. Fixed by the hint
 * prototype: a teaching hint needs the cells that cause a deduction, not only
 * the cells it affects.
 */
export type Detection = {
  technique: TechniqueId;
  tier: Tier;
  /** Where to look. Drives the warm house glow. */
  houses: HouseRef[];
  /** The defining cells. Teal ring. */
  causeCells: CellRef[];
  causeCandidates: Candidate[];
  /** At most one for tier 1. */
  placements: Placement[];
  /** Struck through in red. */
  eliminations: Candidate[];
  geometry?: PatternGeometry;
};

export type Difficulty = "easy" | "medium" | "hard" | "expert";
