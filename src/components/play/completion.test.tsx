import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Completion } from "./completion";
import { formatElapsed } from "./elapsed";

describe("the completion panel", () => {
  it("shows time, difficulty, and hints used", () => {
    render(
      <Completion difficulty="hard" seconds={185} hints={2} onNext={vi.fn()} />,
    );

    expect(screen.getByText("3:05")).toBeInTheDocument();
    expect(screen.getByText("Hard")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("serves the next puzzle in one tap", async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();
    render(
      <Completion difficulty="easy" seconds={10} hints={0} onNext={onNext} />,
    );

    await user.click(screen.getByRole("button", { name: "Next puzzle" }));

    expect(onNext).toHaveBeenCalledTimes(1);
  });
});

describe("the elapsed time", () => {
  it("reads as minutes and padded seconds", () => {
    expect(formatElapsed(0)).toBe("0:00");
    expect(formatElapsed(65)).toBe("1:05");
    expect(formatElapsed(600)).toBe("10:00");
  });

  it("adds hours past an hour", () => {
    expect(formatElapsed(3725)).toBe("1:02:05");
  });
});
