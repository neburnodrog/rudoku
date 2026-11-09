"use client";

import { useCallback, useEffect, useMemo } from "react";
import { cellAt, cellIndex, peersOf } from "@/engine/board";
import type { Digit } from "@/engine/types";
import { modalIsOpen } from "@/components/modal";
import {
  conflictingCells,
  remainingCount,
  wrongCells,
  type SavedGrid,
} from "@/store/board-state";
import { useBoardStore } from "@/store/board-store";
import { useSettings } from "@/store/use-settings";
import { BoardGrid } from "./board-grid";
import type { CellHighlight } from "./board-cell";
import { Panel } from "./panel";

/**
 * A shifted digit reports the shifted character as `key`: Shift+4 is "$" on a
 * US layout. `code` stays Digit4 whatever the modifier and the layout do, so
 * the digit is read from there and `key` is only the fallback.
 */
function digitFromKey(event: KeyboardEvent): Digit | null {
  const code = /^(?:Digit|Numpad)([1-9])$/.exec(event.code);
  if (code?.[1]) return Number(code[1]) as Digit;
  if (/^[1-9]$/.test(event.key)) return Number(event.key) as Digit;
  return null;
}

function isEraseKey(event: KeyboardEvent): boolean {
  if (event.key === "Backspace" || event.key === "Delete") return true;
  return event.code === "Digit0" || event.code === "Numpad0" || event.key === "0";
}

const EMPTY: ReadonlySet<number> = new Set();

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return ["BUTTON", "A", "INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
}

export function Workbench({
  givens,
  solution,
  saved,
  panelHeader,
  panelFooter,
}: {
  givens: string;
  /** 81 digits. Drives the check action and mistake feedback. */
  solution: string;
  /** An unfinished grid to restore instead of starting from the givens. */
  saved?: SavedGrid;
  panelHeader?: React.ReactNode;
  panelFooter?: React.ReactNode;
}) {
  const state = useBoardStore();
  const settings = useSettings();

  useEffect(() => {
    useBoardStore.getState().load(givens, saved);
  }, [givens, saved]);

  // Auto-candidates is a setting, but its per-puzzle promise lives in the board
  // store: the transition is what stashes the player's own annotations and
  // hands them back. Loading a puzzle starts it off, so this follows the
  // setting back on.
  useEffect(() => {
    const store = useBoardStore.getState();
    if (store.autoCandidates !== settings.autoCandidates) {
      store.toggleAutoCandidates();
    }
  }, [settings.autoCandidates, state.autoCandidates]);

  const conflicts = useMemo(() => conflictingCells(state), [state]);

  const wrong = useMemo(
    () => wrongCells(state, solution),
    [state, solution],
  );

  const mistakes = settings.mistakeFeedback ? wrong : EMPTY;

  const peers = useMemo(() => {
    if (state.selected === null || !settings.peerWash) return EMPTY;
    return new Set(peersOf(cellAt(state.selected)).map(cellIndex));
  }, [state.selected, settings.peerWash]);

  const selectedDigit =
    !settings.sameDigitWash || state.selected === null
      ? null
      : (state.cells[state.selected]?.entry ?? null);

  const highlightAt = useCallback(
    (index: number): CellHighlight => ({
      selected: state.selected === index,
      focusable: state.selected === null ? index === 0 : state.selected === index,
      peer: peers.has(index),
      sameDigit:
        selectedDigit !== null && state.cells[index]?.entry === selectedDigit,
      conflict: conflicts.has(index),
      mistake: mistakes.has(index),
    }),
    [conflicts, mistakes, peers, selectedDigit, state.cells, state.selected],
  );

  const onCheck = useCallback(() => {
    const store = useBoardStore.getState();
    const placed = store.cells.filter(
      (cell) => !cell.given && cell.entry !== null,
    ).length;
    if (placed === 0) {
      store.report("Nothing to check yet.");
      return;
    }
    const count = wrongCells(store, solution).size;
    if (count === 0) {
      store.report("Every digit you placed is correct.");
      return;
    }
    store.report(
      count === 1 ? "1 digit is wrong." : `${count} digits are wrong.`,
    );
  }, [solution]);

  // Digits, Space, and the history keys fire anywhere on the page. Arrows stay
  // on the board, so a player can still leave the grid by keyboard.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (modalIsOpen()) return;
      const store = useBoardStore.getState();
      const meta = event.ctrlKey || event.metaKey;

      if (meta && event.key.toLowerCase() === "z") {
        event.preventDefault();
        if (event.shiftKey) store.redo();
        else store.undo();
        return;
      }
      if (meta && event.key.toLowerCase() === "y") {
        event.preventDefault();
        store.redo();
        return;
      }
      if (meta) return;

      const digit = digitFromKey(event);
      if (digit !== null) {
        event.preventDefault();
        store.input(digit, event.shiftKey);
        return;
      }
      if (isEraseKey(event)) {
        event.preventDefault();
        store.erase();
        return;
      }
      if (event.key === " " && !isTypingTarget(event.target)) {
        event.preventDefault();
        store.toggleAnnotating();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const onGridEnter = useCallback(() => {
    const store = useBoardStore.getState();
    if (store.selected === null) store.select(0);
  }, []);

  const onGridKeyDown = useCallback((event: React.KeyboardEvent) => {
    const store = useBoardStore.getState();
    const toEdge = event.shiftKey;
    const wholeGrid = event.ctrlKey || event.metaKey;
    switch (event.key) {
      case "ArrowUp":
        store.move({ rows: -1 }, toEdge);
        break;
      case "ArrowDown":
        store.move({ rows: 1 }, toEdge);
        break;
      case "ArrowLeft":
        store.move({ cols: -1 }, toEdge);
        break;
      case "ArrowRight":
        store.move({ cols: 1 }, toEdge);
        break;
      case "Home":
        store.move(wholeGrid ? { rows: -1, cols: -1 } : { cols: -1 }, true);
        break;
      case "End":
        store.move(wholeGrid ? { rows: 1, cols: 1 } : { cols: 1 }, true);
        break;
      default:
        return;
    }
    event.preventDefault();
  }, []);

  return (
    <div className="workbench">
      <BoardGrid
        cells={state.cells}
        highlightAt={highlightAt}
        colorblind={settings.colorblind}
        markConflicts={settings.conflictMarking}
        onSelect={state.select}
        onKeyDown={onGridKeyDown}
        onEnter={onGridEnter}
      />
      <Panel
        header={panelHeader}
        footer={panelFooter}
        remaining={(digit) => remainingCount(state, digit)}
        annotating={state.annotating}
        canUndo={state.historyIndex > 0}
        canRedo={state.historyIndex < state.history.length}
        status={state.status}
        onDigit={(digit, invert) => state.input(digit, invert)}
        onErase={state.erase}
        onToggleAnnotating={state.toggleAnnotating}
        onUndo={state.undo}
        onRedo={state.redo}
        onCheck={onCheck}
      />
    </div>
  );
}
