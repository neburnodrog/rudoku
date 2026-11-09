import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FreePlay } from "@/components/play/free-play";
import { SettingsControl } from "@/components/settings/settings-control";
import { APP_NAME } from "@/config/app";
import { DIFFICULTIES, difficultyLabel, isDifficulty } from "@/config/difficulty";

export const dynamicParams = false;

type PlayParams = { params: Promise<{ difficulty: string }> };

export function generateStaticParams() {
  return DIFFICULTIES.map((difficulty) => ({ difficulty }));
}

export async function generateMetadata({
  params,
}: PlayParams): Promise<Metadata> {
  const { difficulty } = await params;
  if (!isDifficulty(difficulty)) return { title: APP_NAME };
  return {
    title: `${difficultyLabel(difficulty)} free play · ${APP_NAME}`,
    alternates: { canonical: `/play/${difficulty}` },
  };
}

export default async function PlayPage({ params }: PlayParams) {
  const { difficulty } = await params;
  if (!isDifficulty(difficulty)) notFound();

  return (
    <main className="board-page">
      <div className="board-page-head">
        <h1 className="board-page-title">
          {difficultyLabel(difficulty)} free play
        </h1>
        <SettingsControl />
      </div>
      <FreePlay difficulty={difficulty} />
    </main>
  );
}
