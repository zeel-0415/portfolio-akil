import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import Home from "./Home";

describe("Interactive home preview", () => {
  it("switches the preview and live destination together", async () => {
    const user = userEvent.setup();
    render(<Home />);

    await user.click(screen.getByRole("button", { name: "PowerDesk" }));
    expect(screen.getByRole("link", { name: "Open PowerDesk website" })).toHaveAttribute("href", "https://crm.powermaxfitness.net/login");
    expect(screen.getByAltText("PowerDesk public website preview")).toBeInTheDocument();
    expect(screen.getByAltText("PowerDesk public website preview").closest("a")).toBeNull();
  });
});
