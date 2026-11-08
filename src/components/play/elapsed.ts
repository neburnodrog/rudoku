"use client";

import { useEffect, useRef, useState } from "react";

export function formatElapsed(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const rest = String(seconds % 60).padStart(2, "0");
  if (minutes < 60) return `${minutes}:${rest}`;
  const hours = Math.floor(minutes / 60);
  return `${hours}:${String(minutes % 60).padStart(2, "0")}:${rest}`;
}

/**
 * Whole seconds of wall time since the first render, so a backgrounded tab
 * still counts. It stops updating while `running` is false and picks the total
 * back up if `running` returns, which is why a session is remounted per puzzle
 * rather than reset in place. `offset` is the time a resumed puzzle already
 * carries; it is read once, at mount.
 */
export function useElapsed(running: boolean, offset = 0): number {
  const [seconds, setSeconds] = useState(offset);
  const startedAt = useRef(0);
  const base = useRef(offset);

  useEffect(() => {
    if (startedAt.current === 0) {
      startedAt.current = Date.now() - base.current * 1000;
    }
    if (!running) return;
    const id = window.setInterval(
      () => setSeconds(Math.floor((Date.now() - startedAt.current) / 1000)),
      250,
    );
    return () => window.clearInterval(id);
  }, [running]);

  return seconds;
}
