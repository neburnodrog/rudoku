/** The key map locked by ticket 13. The shortcut sheet is the only reader, so
 *  a binding and its description live here once. The hint keys, H and Escape
 *  to dismiss, join the table with the hint control in slice 27. */
export const SHORTCUTS: readonly { keys: string; action: string }[] = [
  { keys: "1-9", action: "Place a digit, or toggle an annotation" },
  { keys: "Shift + 1-9", action: "The same, in the other input state" },
  { keys: "Space", action: "Switch between entry and annotation" },
  { keys: "Backspace, Delete, 0", action: "Erase the entry, then the annotations" },
  { keys: "Arrows", action: "Move the selection one cell, no wrap" },
  { keys: "Shift + Arrows", action: "Jump to the edge of the row or column" },
  { keys: "Home, End", action: "First or last cell of the row" },
  { keys: "Ctrl + Home, Ctrl + End", action: "First or last cell of the grid" },
  { keys: "Ctrl + Z", action: "Undo" },
  { keys: "Ctrl + Shift + Z, Ctrl + Y", action: "Redo" },
  { keys: "Tab", action: "Move between the board and the panel" },
  { keys: "?", action: "Open this sheet" },
  { keys: "Escape", action: "Close this sheet" },
];

export const SHORTCUT_NOTE = "Cmd works wherever Ctrl is listed.";
