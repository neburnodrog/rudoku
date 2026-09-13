import { Workbench } from "@/components/board/workbench";
import { APP_NAME } from "@/config/app";

/**
 * Temporary route. Ticket 18 builds the board against one hardcoded puzzle;
 * ticket 20 replaces this with /play/<difficulty> and deletes it.
 */
const PUZZLE =
  "530070000600195000098000060800060003400803001700020006060000280000419005000080079";

export const metadata = { title: `Board · ${APP_NAME}` };

export default function BoardPage() {
  return (
    <main className="board-page">
      <h1 className="board-page-title">Board</h1>
      <Workbench givens={PUZZLE} />
    </main>
  );
}
