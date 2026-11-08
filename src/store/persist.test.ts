import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { WRITE_DELAY_MS, createDebouncedWriter } from "./persist";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("the debounced writer", () => {
  it("writes nothing until the window closes", () => {
    const write = vi.fn();
    createDebouncedWriter(write).schedule();

    vi.advanceTimersByTime(WRITE_DELAY_MS - 1);
    expect(write).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(write).toHaveBeenCalledTimes(1);
  });

  it("coalesces a burst into one write", () => {
    const write = vi.fn();
    const writer = createDebouncedWriter(write);

    writer.schedule();
    vi.advanceTimersByTime(300);
    writer.schedule();
    vi.advanceTimersByTime(300);
    writer.schedule();
    vi.advanceTimersByTime(WRITE_DELAY_MS);

    expect(write).toHaveBeenCalledTimes(1);
  });

  it("starts a new window after a write", () => {
    const write = vi.fn();
    const writer = createDebouncedWriter(write);

    writer.schedule();
    vi.advanceTimersByTime(WRITE_DELAY_MS);
    writer.schedule();
    vi.advanceTimersByTime(WRITE_DELAY_MS);

    expect(write).toHaveBeenCalledTimes(2);
  });

  it("flushes a pending write at once", () => {
    const write = vi.fn();
    const writer = createDebouncedWriter(write);

    writer.schedule();
    writer.flush();

    expect(write).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(WRITE_DELAY_MS);
    expect(write).toHaveBeenCalledTimes(1);
  });

  it("flushes nothing when nothing is pending", () => {
    const write = vi.fn();

    createDebouncedWriter(write).flush();

    expect(write).not.toHaveBeenCalled();
  });

  it("drops a pending write when cancelled", () => {
    const write = vi.fn();
    const writer = createDebouncedWriter(write);

    writer.schedule();
    writer.cancel();
    vi.advanceTimersByTime(WRITE_DELAY_MS);

    expect(write).not.toHaveBeenCalled();
  });
});
