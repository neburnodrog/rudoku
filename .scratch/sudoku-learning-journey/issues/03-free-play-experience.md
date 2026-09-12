# Free play experience

Type: grilling
Status: closed
Assignee: neburnodrog
Blocked by: none

## Question

Decide the free play rules:

- Pencil marks: manual only, or an auto-candidates toggle?
- Mistake feedback: immediate, on demand, or never?
- Undo and redo scope.
- Timer: on, off, or optional?
- Puzzle selection: endless random per tier, numbered sets, a daily puzzle, or a mix?
- Completion: what happens when a puzzle is solved?

Each bullet closes as a recorded decision on this ticket.

## Resolution (2026-09-07)

- Pencil marks: manual entry plus an auto-candidates toggle that fills and maintains all candidates. Teaching hints can rely on candidates being visible when the toggle is on.
- Mistake feedback: off by default. A settings toggle enables immediate wrong-digit highlighting; a check-board action is always available on demand. No automatic flagging otherwise.
- Undo and redo: unlimited, one history stack covering digit entries, erases, and pencil-mark changes, back to the start of the puzzle.
- Timer: always runs and shows by default; a setting hides it. Solve time is recorded in local progress either way.
- Puzzle selection: player picks a tier and gets endless puzzles from the shipped graded dataset, plus one shared daily puzzle. No numbered sets. How the daily is picked deterministically belongs to [Puzzle sourcing and grading](09-puzzle-sourcing.md).
- Completion: subtle solved animation, then a panel with solve time, tier, and hints used, plus a one-tap next puzzle in the same tier. Daily completion also shows the local streak. No score or stars.
