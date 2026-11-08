/** Ticket 21: one snapshot write per second of play at most. */
export const WRITE_DELAY_MS = 1000;

export type DebouncedWriter = {
  /** Asks for a write. Calls inside the window coalesce into one. */
  schedule: () => void;
  /** Writes now if one is pending. Nothing pending writes nothing. */
  flush: () => void;
  cancel: () => void;
};

/**
 * Trailing-edge coalescing: the first request starts the window and every
 * request inside it rides along, so a burst of grid edits costs one write.
 */
export function createDebouncedWriter(
  write: () => void,
  delayMs: number = WRITE_DELAY_MS,
): DebouncedWriter {
  let timer: ReturnType<typeof setTimeout> | null = null;

  function clear() {
    if (timer === null) return false;
    clearTimeout(timer);
    timer = null;
    return true;
  }

  return {
    schedule() {
      if (timer !== null) return;
      timer = setTimeout(() => {
        timer = null;
        write();
      }, delayMs);
    },
    flush() {
      if (clear()) write();
    },
    cancel() {
      clear();
    },
  };
}
