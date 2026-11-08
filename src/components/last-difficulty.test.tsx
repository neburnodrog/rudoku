import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import {
  emptyProgress,
  withLastDifficulty,
  writeProgress,
} from "@/store/progress";
import { LastDifficulty } from "./last-difficulty";

beforeEach(() => {
  localStorage.clear();
});

describe("the last played difficulty", () => {
  it("names the difficulty the player last opened", async () => {
    writeProgress(withLastDifficulty(emptyProgress(), "expert"));

    render(<LastDifficulty />);

    expect(await screen.findByText("Last played: Expert")).toBeInTheDocument();
  });

  it("says nothing before anything is played", () => {
    const { container } = render(<LastDifficulty />);

    expect(container).toBeEmptyDOMElement();
  });
});
