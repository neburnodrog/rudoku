"use client";

import { Eraser, Pencil, Redo2, Undo2 } from "lucide-react";
import type { Digit } from "@/engine/types";

const DIGITS: readonly Digit[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export function Panel({
  header,
  footer,
  remaining,
  annotating,
  autoCandidates,
  canUndo,
  canRedo,
  status,
  onDigit,
  onErase,
  onToggleAnnotating,
  onToggleAutoCandidates,
  onUndo,
  onRedo,
  onCheck,
}: {
  /** The timer sits here, above the digits. */
  header?: React.ReactNode;
  /** The completion stats sit here, below the status line. */
  footer?: React.ReactNode;
  remaining: (digit: Digit) => number;
  annotating: boolean;
  autoCandidates: boolean;
  canUndo: boolean;
  canRedo: boolean;
  status: string;
  onDigit: (digit: Digit, invert: boolean) => void;
  onErase: () => void;
  onToggleAnnotating: () => void;
  onToggleAutoCandidates: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onCheck: () => void;
}) {
  return (
    <div className="panel">
      {header}

      <div className="panel-digits">
        {DIGITS.map((digit) => {
          const left = remaining(digit);
          return (
            <button
              key={digit}
              type="button"
              className="panel-digit"
              data-spent={left === 0}
              aria-label={`${digit}, ${left} left`}
              onClick={(event) => onDigit(digit, event.shiftKey)}
            >
              {digit}
              <small aria-hidden>{left}</small>
            </button>
          );
        })}
      </div>

      <div className="panel-tools">
        <button
          type="button"
          className="panel-tool"
          aria-label="Annotations"
          aria-pressed={annotating}
          onClick={onToggleAnnotating}
        >
          <Pencil aria-hidden size={18} />
        </button>
        <button
          type="button"
          className="panel-tool"
          aria-label="Erase"
          onClick={onErase}
        >
          <Eraser aria-hidden size={18} />
        </button>
        <button
          type="button"
          className="panel-tool"
          aria-label="Undo"
          disabled={!canUndo}
          onClick={onUndo}
        >
          <Undo2 aria-hidden size={18} />
        </button>
        <button
          type="button"
          className="panel-tool"
          aria-label="Redo"
          disabled={!canRedo}
          onClick={onRedo}
        >
          <Redo2 aria-hidden size={18} />
        </button>
      </div>

      <button
        type="button"
        className="panel-wide"
        aria-pressed={autoCandidates}
        onClick={onToggleAutoCandidates}
      >
        Auto-candidates {autoCandidates ? "on" : "off"}
      </button>

      <button type="button" className="panel-wide" onClick={onCheck}>
        Check board
      </button>

      {/* The one status line. It is the live region too, so a screen reader
          and a sighted player read the same string. */}
      <p role="status" aria-live="polite" className="panel-status">
        {status}
      </p>

      {footer}
    </div>
  );
}
