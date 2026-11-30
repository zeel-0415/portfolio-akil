import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Navbar from "./Navbar";

describe("Navbar", () => {
  it("uses keyboard-reachable anchors and closes the mobile menu with Escape", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    await user.tab();
    expect(screen.getByRole("link", { name: /akil\.dev/i })).toHaveFocus();
    expect(screen.getByRole("link", { name: "Work" })).toHaveAttribute("href", "#projects");

    const menuButton = screen.getByRole("button", { name: /open navigation menu/i });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");

    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: /open navigation menu/i })).toHaveAttribute("aria-expanded", "false");
  });
});
