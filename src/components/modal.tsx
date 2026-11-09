"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

/** True while any modal is on screen. The game keys read it and stand down, so
 *  a digit typed into a dialog never reaches the board. */
export function modalIsOpen(): boolean {
  return document.querySelector("dialog[open]") !== null;
}

/**
 * A native dialog, so the focus trap, Escape, and the return of focus to the
 * opener are the browser's work rather than ours. Two of these stack: the
 * shortcut sheet opens over the settings dialog and hands focus back to the
 * link that opened it.
 */
export function Modal({
  title,
  open,
  onClose,
  children,
}: {
  title: string;
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) node.showModal();
    if (!open && node.open) node.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className="modal"
      aria-labelledby={titleId}
      onClose={onClose}
    >
      <div className="modal-head">
        <h2 id={titleId} className="modal-title">
          {title}
        </h2>
        <button
          type="button"
          className="modal-close"
          aria-label="Close"
          onClick={onClose}
        >
          <X aria-hidden size={18} />
        </button>
      </div>
      {children}
    </dialog>
  );
}
