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
