/**
 * Test boards, written as givens strings so a test never hand-builds candidate
 * state. Every board has a unique solution.
 */
export const BOARDS = {
  /** Row 1 has one empty cell. */
  fullHouse:
    ".34678912672195348198342567859761423426853791713924856961537284287419635345286179",
  /** Row 1 has two empty cells, so no house is full but one. */
  fullHouseNearMiss:
    ".346.8912.721.5348198342567859761423426853791713924856961537284287419635345286179",
  /** Box 1 is empty. No house is full but one, and R1C1 holds one candidate. */
  nakedSingle:
    "...678912...195348...342567859761423426853791713924856961537284287419635345286179",
  /** A mid-solve position: no cell is down to one candidate, but row 2 can fit
   *  its 4 in only one place. */
  hiddenSingle:
    "534678912.7......81.8.425.78.....4.34.68..7.1.13...856...5..284.874....53...8.1.9",
  /** A mid-solve position where no tier 1 technique applies. */
  tierOneStuck:
    "5.467..12...1..34.1...4.5.7859..14....6.....1.1...4.....1.3.2.4..7419.35..52..1.9",
  /** Falls to naked singles alone. */
  easy: "530070000600195000098000060800060003400803001700020006060000280000419005000080079",
  /** Needs a hidden single to finish. */
  medium:
    "53467..1..7......81.8.425.78.....4.34.68..7...13....5....5..284.874.....3...8.1.9",
  /** Box 2 holds its 9s in column 6 alone. */
  pointing:
    "......92..8.14.75...526.481..7.2.1.41...9.5.765.71.2.8.....2379....3.6155...71842",
  /** Column 3 holds its 2s in box 1 alone. */
  claiming:
    "8..4.9.754..5...89.59..2.64..1...59738.95.4219.5...638..8395746593674812..4128953",
  /** Column 7 holds a 1/2 pair. Box 4 keeps its 2s in two rows and row 4 keeps
   *  its 1s in two boxes, so neither intersection applies. */
  nakedPair:
    "251467893.4.953.6.3698217....5.89.7.19.3756.8.8..42......7.6....1.298.3797.5.4.86",
  /** The 7 and the 9 of column 6 fit in two cells between them. Row 1 holds two
   *  cells over three digits, 1, 4, and 7, so no naked pair applies. */
  hiddenPair:
    "8.....2...26......75.12.6985819.276.4......52.32.75.812957..1463.....829..829.537",
  /** Row 9 holds a 3/7/9 triple. */
  nakedTriple:
    "61973..82.28...7.3..3..8.1.291576834847.9.625..6482.7..8261...7165..7.....4.5....",
  /** The 1, 7, and 9 of row 2 fit in three cells, but only once the eliminations
   *  in HIDDEN_TRIPLE_ELIMINATIONS are in play. */
  hiddenTriple:
    "......2...26......75.12.6985819.276.4......52.32.75.812957..146......829..829.537",
  /** A position past every tier 1 and tier 2 technique. Row 3 carries each
   *  subset one cell short: 1 and 6 across three cells, 1, 2, and 7 across four
   *  cells, and three cells spanning the four digits 1, 2, 7, and 9. */
  tierTwoStuck:
    "142.876.97964.218.385...4..92174.8..4.36982.16.8.2194.51427.3.8837..45..2698..714",
  /** Needs a naked pair to finish. */
  hard:
    "..51..4.....3...........638.7.........6.4.9..89..25..361...3.7....9......8...4.6.",
  /** A unique puzzle that tier 1 alone cannot finish. */
  beyondTierOne:
    "5..67...2...1..34.......5.7859..1.....6.......1...4.....1.3.2....74.9.3....2..1.9",
  /** Two solutions: 6 and 7 can swap around the R1C4-R1C5-R4C4-R4C5 rectangle. */
  notUnique:
    "534..8912672195348198342567859..1423426853791713924856961537284287419635345286179",
  /** Filled, but every column repeats all nine digits. */
  filledButIllegal: "123456789".repeat(9),
  /** Row 1 holds two 5s and nothing else is placed. */
  illegalGivens: "55" + ".".repeat(79),
} as const;

/** The eliminations BOARDS.hiddenTriple needs before its triple is visible,
 *  as [row, column, digit]. The ladder reaches them on its own; a test passes
 *  them so it can start at the position rather than replay the solve. */
export const HIDDEN_TRIPLE_ELIMINATIONS: readonly [number, number, number][] = [
  [0, 5, 3],
  [0, 5, 4],
  [0, 5, 6],
  [0, 5, 8],
  [1, 5, 3],
  [1, 5, 4],
  [1, 5, 8],
  [7, 3, 3],
  [7, 4, 3],
  [7, 5, 3],
];
