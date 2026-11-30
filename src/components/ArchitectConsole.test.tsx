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
});
