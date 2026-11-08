import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import {
  emptyProgress,
  freePlayContext,
  withLastDifficulty,
  withSnapshot,
  writeProgress,
  type Snapshot,
} from "@/store/progress";
import { ResumeSlot, StoredResumeSlot } from "./resume-slot";

const SNAPSHOT: Snapshot = {
  puzzleId: "medium-4",
  givens: ".".repeat(81),
  entries: ".".repeat(81),
  annotations: ",".repeat(80),
  seconds: 12,
  hints: 0,
};

beforeEach(() => {
  localStorage.clear();
});

describe("resume slot", () => {
  it("links to the target it is given", () => {
    render(
      <ResumeSlot target={{ label: "Resume today's daily", href: "/daily" }} />,
    );

    expect(
      screen.getByRole("link", { name: "Resume today's daily" }),
    ).toHaveAttribute("href", "/daily");
  });

  it("renders no landmark and no link when nothing is in progress", () => {
    render(<ResumeSlot />);

    expect(screen.queryByRole("region", { name: "Resume" })).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
  });
});

describe("the stored resume slot", () => {
  it("links to the free play puzzle left unfinished", async () => {
    writeProgress(
      withLastDifficulty(
        withSnapshot(emptyProgress(), freePlayContext("medium"), SNAPSHOT),
        "medium",
      ),
    );

    render(<StoredResumeSlot />);

    expect(
      await screen.findByRole("link", { name: "Resume Medium free play" }),
    ).toHaveAttribute("href", "/play/medium");
  });

  it("renders nothing for a player with no progress and no lessons yet", () => {
    render(<StoredResumeSlot />);

    expect(screen.queryByRole("link")).toBeNull();
  });
});
