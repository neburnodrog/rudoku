# Keyboard controls and input vocabulary

Type: grilling
Status: resolved (2026-09-11)
Assignee: neburnodrog
Blocked by: none

## Question

Lock the keyboard map and the names of the two input modes for the decided Workbench board ([Board UI prototype](04-board-ui-prototype.md)). Settled by the user already:

- "Annotation" is the term for what the prototype called pencil mode. It is a toggleable state, not a named mode: the UI shows a single annotation toggle, and the default state carries no user-facing name. "Entry" names the default state internally (code and docs only). The glossary is updated.
- Shift+number places an annotation without toggling the state.
- Tab toggles the annotation state.
- Ctrl+Z steps back through history. Stepping forward again (redo) stays possible until a new action overwrites the forward history.

Still to decide:

- The full map: redo binding (Ctrl+Shift+Z, Ctrl+Y, or both), erase, mode toggle key besides Tab, hint request, auto-candidates toggle, and whether number-first placement gets a key.
- Whether Tab stealing focus navigation conflicts with [Board accessibility](12-board-accessibility.md); the two tickets must agree.
- How the history model interacts with the auto-candidates toggle and mistake checks from [Free play experience](03-free-play-experience.md), which already fixed unlimited undo over all actions.

## Answer

Decided with the user on 2026-09-11. This ticket agrees with [Board accessibility](12-board-accessibility.md): Tab is never intercepted, so the ARIA grid keeps its native exit and WCAG 2.1.2 holds. Where ticket 12 says "mode switch" in its touch-target ruling, read "annotation toggle, undo, and redo"; the 44px rule applies to all three.

### Input vocabulary

- Two input states: entry (default, unnamed in the UI) and annotation. The panel shows one icon-only toggle with a pencil glyph, accessible label "Annotations". Flipping it sets the status line to "Annotations on" or "Annotations off".
- Shift inverts the current state for one keypress or one digit-button click: Shift+digit writes an annotation from the entry state and places an entry from the annotation state.
- Cell-first only. A digit with no cell selected does nothing; the status line says "select a cell first". No number-first path exists.
- The Workbench panel action row holds erase, undo, and redo. Redo is disabled when the forward history is empty.

### Key map

| Key | Action |
| --- | --- |
| 1-9 | Place an entry or toggle an annotation on the selected cell, per the current state |
| Shift+1-9 | The same, in the other state |
| Space | Toggle the annotation state |
| Backspace, Delete, 0 | Erase: remove the entry if present, otherwise clear all annotations |
| Arrows | Move the selection one cell, no wrap at edges |
| Shift+Arrows | Jump to the first or last cell of the row or column in that direction |
| Home, End | First or last cell of the row |
| Ctrl+Home, Ctrl+End | First or last cell of the grid |
| Ctrl+Z | Undo |
| Ctrl+Shift+Z, Ctrl+Y | Redo |
| H | Reveal the next hint stage |
| Escape | Dismiss the current hint; otherwise nothing |
| ? (Shift+/) | Open the shortcut sheet; Escape closes it |
| Tab, Shift+Tab | Native focus movement between board and panel, never intercepted |

Cmd is accepted wherever Ctrl is listed. Auto-candidates has no key; the panel toggle is its only control. Enter on a cell does nothing. PageUp and PageDown do nothing.

### Key scope

Digits, Space, H, Escape, and the history keys fire anywhere on the game page and act on the selected cell. Arrows, Shift+Arrows, Home, and End move the selection only while the board has focus, so panel focus movement stays standard. No game key fires while a dialog such as the shortcut sheet is open. The shortcut sheet is also linked from settings.

### Collisions

- A given ignores digits and erase; the status line says "given".
- In the annotation state a digit on a cell with an entry is blocked; the status line says "erase the digit first".
- Pressing the digit a cell already holds is a no-op and adds no history step.

### History model

Only grid edits enter the single undo stack: entries, erases, and annotation changes. The annotation state toggle, the auto-candidates toggle, hint requests, and on-demand checks are view state and never enter history. Undo while auto-candidates is on restores the entry and recomputes candidates. Turning auto-candidates off restores the player's manual annotations exactly as they were before it went on. Hint usage still counts toward the completion stats.
