import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import LandingPage from "./page";
import { APP_TAGLINE } from "@/config/app";

describe("landing page", () => {
  it("shows the tagline", () => {
    render(<LandingPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: APP_TAGLINE }),
    ).toBeInTheDocument();
  });

  it("offers three entry cards", () => {
    render(<LandingPage />);
    const cards = within(
      screen.getByRole("list", { name: "Entry points" }),
    ).getAllByRole("listitem");
    expect(cards).toHaveLength(3);
    expect(screen.getByRole("link", { name: /Lessons/ })).toHaveAttribute(
      "href",
      "/lessons",
    );
    expect(screen.getByRole("link", { name: /Free play/ })).toHaveAttribute(
      "href",
      "/play",
    );
    expect(screen.getByRole("link", { name: /Daily/ })).toHaveAttribute(
      "href",
      "/daily",
    );
  });
});
