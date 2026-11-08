"use client";

import { useSyncExternalStore } from "react";
import {
  progressSnapshot,
  subscribeProgress,
  type ProgressDocument,
} from "./progress";

/** Null on the server, where there is no device to read progress from. The
 *  first client render fills it in. */
export function useProgress(): ProgressDocument | null {
  return useSyncExternalStore(subscribeProgress, progressSnapshot, () => null);
}
