"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { DIFFICULTIES, difficultyLabel, isDifficulty } from "@/config/difficulty";
import { readProgress } from "@/store/progress";

/**
 * The last played difficulty lives on the device, so the choice can only be
 * made in the browser. The list below is what a player without JavaScript, or
 * a crawler, reads instead.
 */
export default function PlayIndexPage() {
  const router = useRouter();

  useEffect(() => {
    const last = readProgress().lastDifficulty;
    const difficulty = last !== null && isDifficulty(last) ? last : "easy";
    router.replace(`/play/${difficulty}`);
  }, [router]);

  return (
    <main className="board-page">
      <h1 className="board-page-title">Free play</h1>
      <ul aria-label="Difficulties" className="play-links">
        {DIFFICULTIES.map((difficulty) => (
          <li key={difficulty}>
            <Link href={`/play/${difficulty}`}>{difficultyLabel(difficulty)}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
