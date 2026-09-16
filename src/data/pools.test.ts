import { describe, expect, it } from "vitest";
import { loadFreePlayPool } from "./pools";

/** Shape only. The pipeline is the gate, so nothing here re-grades the dataset. */
describe("the Easy free-play pool", () => {
  it("holds 500 records", async () => {
    const pool = await loadFreePlayPool("easy");

    expect(pool).toHaveLength(500);
  });

  it("gives every record a unique id", async () => {
    const pool = await loadFreePlayPool("easy");

    expect(new Set(pool.map((record) => record.id)).size).toBe(pool.length);
  });

  it("carries givens, solution, difficulty, and hardest technique on every record", async () => {
    const pool = await loadFreePlayPool("easy");

    for (const record of pool) {
      expect(record.givens).toMatch(/^[1-9.]{81}$/);
      expect(record.solution).toMatch(/^[1-9]{81}$/);
      expect(record.difficulty).toBe("easy");
      expect(["full-house", "naked-single"]).toContain(record.hardestTechnique);
    }
  });
});

describe("a pool that is not generated yet", () => {
  it("fails with the difficulty in the message", async () => {
    await expect(loadFreePlayPool("expert")).rejects.toThrow(/expert/);
  });
});
