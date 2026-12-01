import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import ArchitectConsole from "./ArchitectConsole";

describe("Architecture Lab", () => {
  it("updates the visible plan when a constraint changes", async () => {
    const user = userEvent.setup();
    render(<ArchitectConsole />);

    expect(screen.getByText("Laravel REST API")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "AI-assisted app" }));

    expect(screen.getByText("Python worker + queue")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "AI-assisted app" })).toHaveAttribute("aria-pressed", "true");
  });

  it("shows evidence for the role selected by a recruiter", async () => {
    const user = userEvent.setup();
    render(<ArchitectConsole />);
    await user.click(screen.getByRole("button", { name: /Hiring \/ HR/i }));
    await user.click(screen.getByRole("button", { name: /Backend developer/i }));
    expect(screen.getByText("Powermax E-commerce Platform")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Explore the public website/i })).toHaveAttribute("href", "https://powermaxfitness.net/");
  });

  it("steps through the request and resets the brief", async () => {
    const user = userEvent.setup();
    render(<ArchitectConsole />);
    await user.click(screen.getByRole("button", { name: /Start walkthrough/ }));
    expect(screen.getByText("A visitor submits an action.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Next step/ }));
    expect(screen.getByText("The API validates the request and permissions.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByRole("button", { name: /Start walkthrough/ })).toBeInTheDocument();
  });
});
