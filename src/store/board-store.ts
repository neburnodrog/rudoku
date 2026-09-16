"use client";

import { create } from "zustand";
import type { Digit } from "@/engine/types";
import {
  createBoardState,
  erase,
  inputDigit,
  moveSelection,
  redo,
  report,
  selectCell,
  toggleAnnotating,
  toggleAutoCandidates,
  undo,
  type BoardState,
} from "./board-state";

export type BoardActions = {
  load: (givens: string) => void;
  select: (index: number) => void;
  move: (delta: { rows?: number; cols?: number }, toEdge?: boolean) => void;
  input: (digit: Digit, invert?: boolean) => void;
  erase: () => void;
  toggleAnnotating: () => void;
  toggleAutoCandidates: () => void;
  undo: () => void;
  redo: () => void;
  report: (status: string) => void;
};

export type BoardStore = BoardState & BoardActions;

/** Every action is one pure transition from board-state.ts, so the rules are
 *  testable without React and the engine can read the grid outside it. */
export const useBoardStore = create<BoardStore>((set) => ({
  ...createBoardState(".".repeat(81)),
  load: (givens) => set(() => createBoardState(givens)),
  select: (index) => set((state) => selectCell(state, index)),
  move: (delta, toEdge) => set((state) => moveSelection(state, delta, toEdge)),
  input: (digit, invert) => set((state) => inputDigit(state, digit, invert)),
  erase: () => set((state) => erase(state)),
  toggleAnnotating: () => set((state) => toggleAnnotating(state)),
  toggleAutoCandidates: () => set((state) => toggleAutoCandidates(state)),
  undo: () => set((state) => undo(state)),
  redo: () => set((state) => redo(state)),
  report: (status) => set((state) => report(state, status)),
}));
