import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ResumeSlot } from "./resume-slot";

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
