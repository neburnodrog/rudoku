import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { readProgress, settingsOf } from "@/store/progress";
import { SettingsControl } from "./settings-control";

/** The table in ticket 22, read through the dialog the player sees. */
const DEFAULTS: readonly [RegExp, boolean][] = [
  [/Mistake feedback/, false],
  [/Timer/, true],
  [/Colorblind/, false],
  [/Peer wash/, false],
  [/Same-digit wash/, true],
  [/Conflict marking/, true],
  [/Auto-candidates/, false],
  [/Teaching hints/, true],
];

beforeEach(() => {
  localStorage.clear();
});

function settingsDialog() {
  return screen.getByRole("dialog", { name: "Settings" });
}

async function openSettings() {
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: "Settings" }));
  return user;
}

describe("the settings dialog", () => {
  it("shows every setting with its default state", async () => {
    render(<SettingsControl />);
    await openSettings();
    const dialog = within(settingsDialog());

    expect(dialog.getAllByRole("checkbox")).toHaveLength(8);
    for (const [name, checked] of DEFAULTS) {
      expect(dialog.getByRole("checkbox", { name })).toHaveProperty(
        "checked",
        checked,
      );
    }
  });

  it("writes a change straight to storage", async () => {
    render(<SettingsControl />);
    const user = await openSettings();

    await user.click(
      within(settingsDialog()).getByRole("checkbox", { name: /Peer wash/ }),
    );

    expect(settingsOf(readProgress()).peerWash).toBe(true);
  });

  it("opens the shortcut sheet over the settings dialog", async () => {
    render(<SettingsControl />);
    const user = await openSettings();

    await user.click(
      within(settingsDialog()).getByRole("button", { name: "Keyboard shortcuts" }),
    );

    expect(
      screen.getByRole("dialog", { name: "Keyboard shortcuts" }),
    ).toBeInTheDocument();
    expect(settingsDialog()).toBeInTheDocument();
  });
});

describe("the shortcut sheet", () => {
  it("opens on ? without the settings dialog", async () => {
    const user = userEvent.setup();
    render(<SettingsControl />);

    await user.keyboard("?");

    expect(
      screen.getByRole("dialog", { name: "Keyboard shortcuts" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("dialog", { name: "Settings" })).toBeNull();
  });

  it("lists the bindings ticket 13 locked", async () => {
    const user = userEvent.setup();
    render(<SettingsControl />);
    await user.keyboard("?");

    const sheet = screen.getByRole("dialog", { name: "Keyboard shortcuts" });
    expect(within(sheet).getByText("Ctrl + Z")).toBeInTheDocument();
    expect(within(sheet).getByText("Shift + 1-9")).toBeInTheDocument();
    expect(within(sheet).getByText("Cmd works wherever Ctrl is listed.")).toBeInTheDocument();
  });

  it("stays shut while another dialog has the screen", async () => {
    render(<SettingsControl />);
    const user = await openSettings();

    await user.keyboard("?");

    expect(screen.queryByRole("dialog", { name: "Keyboard shortcuts" })).toBeNull();
  });
});
