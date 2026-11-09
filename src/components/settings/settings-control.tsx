"use client";

import { useEffect, useState } from "react";
import { Settings2 } from "lucide-react";
import { Modal, modalIsOpen } from "@/components/modal";
import { setSetting, useSettings } from "@/store/use-settings";
import type { SettingKey } from "@/store/progress";
import { ShortcutSheet } from "./shortcut-sheet";

const ROWS: readonly { key: SettingKey; label: string; effect: string }[] = [
  {
    key: "mistakeFeedback",
    label: "Mistake feedback",
    effect: "Flags a wrong digit the moment you place it",
  },
  { key: "timer", label: "Timer", effect: "Shows the clock on the board page" },
  {
    key: "colorblind",
    label: "Colorblind marks",
    effect: "Marks conflicts and matches with shapes, not color alone",
  },
  {
    key: "peerWash",
    label: "Peer wash",
    effect: "Washes the row, column, and box of the selected cell",
  },
  {
    key: "sameDigitWash",
    label: "Same-digit wash",
    effect: "Washes the cells holding the selected cell's digit",
  },
  {
    key: "conflictMarking",
    label: "Conflict marking",
    effect: "Reds a digit that repeats in a peer",
  },
  {
    key: "autoCandidates",
    label: "Auto-candidates",
    effect: "Fills and maintains every cell's candidates",
  },
  {
    key: "hints",
    label: "Teaching hints",
    effect: "Off hides the hint control and stops the H key",
  },
];

/** The gear and both dialogs. The sheet opens over the settings dialog rather
 *  than replacing it, so closing it hands focus back to the link. */
export function SettingsControl() {
  const settings = useSettings();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "?" || modalIsOpen()) return;
      event.preventDefault();
      setSheetOpen(true);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <button
        type="button"
        className="icon-button"
        aria-label="Settings"
        onClick={() => setSettingsOpen(true)}
      >
        <Settings2 aria-hidden size={18} />
      </button>

      <Modal
        title="Settings"
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      >
        <ul className="settings-list">
          {ROWS.map((row) => (
            <li key={row.key}>
              <label className="setting">
                <input
                  type="checkbox"
                  checked={settings[row.key]}
                  onChange={(event) => setSetting(row.key, event.target.checked)}
                />
                <span>
                  {row.label}
                  <small>{row.effect}</small>
                </span>
              </label>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="modal-link"
          onClick={() => setSheetOpen(true)}
        >
          Keyboard shortcuts
        </button>
      </Modal>

      <ShortcutSheet open={sheetOpen} onClose={() => setSheetOpen(false)} />
    </>
  );
}
