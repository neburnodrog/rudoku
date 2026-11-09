import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { Digit } from "@/engine/types";
import { Panel } from "./panel";

function renderPanel(overrides: Partial<Parameters<typeof Panel>[0]> = {}) {
  const props = {
    remaining: (digit: Digit) => (digit === 5 ? 0 : 4),
    annotating: false,
    canUndo: false,
    canRedo: false,
    status: "",
    onDigit: vi.fn(),
    onErase: vi.fn(),
    onToggleAnnotating: vi.fn(),
    onUndo: vi.fn(),
    onRedo: vi.fn(),
    onCheck: vi.fn(),
    ...overrides,
  };
  render(<Panel {...props} />);
  return props;
}

describe("panel", () => {
  it("shows how many of each digit are left", () => {
    renderPanel();

    expect(screen.getByRole("button", { name: "7, 4 left" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "5, 0 left" })).toBeInTheDocument();
  });

  it("fades a digit that is placed out", () => {
    renderPanel();

    expect(screen.getByRole("button", { name: "5, 0 left" })).toHaveAttribute(
      "data-spent",
      "true",
    );
    expect(screen.getByRole("button", { name: "7, 4 left" })).toHaveAttribute(
      "data-spent",
      "false",
    );
  });

  it("reports the annotation state through aria-pressed", () => {
    renderPanel({ annotating: true });

    expect(screen.getByRole("button", { name: "Annotations" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("carries no preference control: auto-candidates lives in settings", () => {
    renderPanel();

    expect(screen.queryByText(/Auto-candidates/)).not.toBeInTheDocument();
  });

  it("passes Shift through as an inversion on a digit click", async () => {
    const user = userEvent.setup();
    const props = renderPanel();

    await user.keyboard("{Shift>}");
    await user.click(screen.getByRole("button", { name: "7, 4 left" }));
    await user.keyboard("{/Shift}");

    expect(props.onDigit).toHaveBeenCalledWith(7, true);
  });

  it("disables undo and redo when there is nothing to walk", () => {
    renderPanel();

    expect(screen.getByRole("button", { name: "Undo" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Redo" })).toBeDisabled();
  });

  it("checks the board only when the player asks", async () => {
    const user = userEvent.setup();
    const props = renderPanel();

    expect(props.onCheck).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Check board" }));

    expect(props.onCheck).toHaveBeenCalledTimes(1);
  });

  it("renders the header and footer it is given", () => {
    renderPanel({
      header: <p>Easy</p>,
      footer: <p>Solved</p>,
    });

    expect(screen.getByText("Easy")).toBeInTheDocument();
    expect(screen.getByText("Solved")).toBeInTheDocument();
  });

  it("exposes the status line as a live region", () => {
    renderPanel({ status: "Placed 5 in R5C5." });

    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("Placed 5 in R5C5.");
    expect(status).toHaveAttribute("aria-live", "polite");
  });
});
