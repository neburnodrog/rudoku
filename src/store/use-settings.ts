"use client";

import { useMemo } from "react";
import {
  DEFAULT_SETTINGS,
  settingsOf,
  updateProgress,
  withSetting,
  type SettingKey,
  type Settings,
} from "./progress";
import { useProgress } from "./use-progress";

/**
 * The player's preferences. The server has no device to read, so it renders the
 * defaults and the first client render replaces them.
 */
export function useSettings(): Settings {
  const progress = useProgress();
  return useMemo(
    () => (progress === null ? DEFAULT_SETTINGS : settingsOf(progress)),
    [progress],
  );
}

export function setSetting(key: SettingKey, value: boolean): void {
  updateProgress((progress) => withSetting(progress, key, value));
}
