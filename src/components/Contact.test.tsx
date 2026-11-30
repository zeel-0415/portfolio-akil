import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const emailMocks = vi.hoisted(() => ({
  init: vi.fn(),
  sendForm: vi.fn(),
}));

vi.mock("@emailjs/browser", () => ({ default: emailMocks }));

import Contact from "./Contact";

async function completeForm() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText("Name"), "Asha Recruiter");
  await user.type(screen.getByLabelText("Email"), "asha@example.com");
  await user.type(screen.getByLabelText("Subject"), "Full-stack role");
  await user.type(screen.getByLabelText("Message"), "Can we discuss a Laravel and React role?");
  return user;
}

async function completeFormAfterRender() {
  render(<Contact />);
  return completeForm();
}

describe("Contact form", () => {
  beforeEach(() => {
    emailMocks.sendForm.mockReset();
    window.sessionStorage.clear();
  });

  it("submits a bounded, valid message and announces success", async () => {
    emailMocks.sendForm.mockResolvedValue({ status: 200, text: "OK" });
    const user = await completeFormAfterRender();
    await user.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => expect(emailMocks.sendForm).toHaveBeenCalledTimes(1));
    expect(await screen.findByRole("status")).toHaveTextContent("Message sent");
    expect(screen.getByLabelText("Name")).toHaveValue("");
  });

  it("silently accepts honeypot submissions without calling EmailJS", async () => {
    const user = await completeFormAfterRender();
    const trap = document.querySelector<HTMLInputElement>('input[name="website"]');
    expect(trap).not.toBeNull();
    fireEvent.change(trap!, { target: { value: "https://spam.example" } });

    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(emailMocks.sendForm).not.toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("received");
  });

  it("announces delivery errors and preserves the message", async () => {
    emailMocks.sendForm.mockRejectedValue(new Error("network"));
    const user = await completeFormAfterRender();
    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByRole("status")).toHaveTextContent("couldn’t send");
    expect(screen.getByLabelText("Message")).toHaveValue("Can we discuss a Laravel and React role?");
  });

  it("restores an Architecture Lab brief", () => {
    window.sessionStorage.setItem("architectureBrief", "Product: Commerce\nPriority: Reliability");
    render(<Contact />);

    expect(screen.getByLabelText("Subject")).toHaveValue("Architecture discussion");
    expect(screen.getByLabelText("Message")).toHaveValue("Product: Commerce\nPriority: Reliability");
  });
});
