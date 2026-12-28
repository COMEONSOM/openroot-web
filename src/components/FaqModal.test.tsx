import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import FaqModal from "./FaqModal";

describe("FaqModal", () => {
  it("renders nothing when closed", () => {
    const { container } = render(<FaqModal isOpen={false} onClose={vi.fn()} />);
    expect(container.innerHTML).toBe("");
  });

  it("renders all 3 categories and switches sections cleanly", () => {
    render(<FaqModal isOpen={true} onClose={vi.fn()} />);

    expect(screen.getByRole("dialog", { name: "Frequently asked questions" })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Courses & Enrollment/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Software Solutions/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Issues & Support/i })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Software Solutions/i }));
    expect(screen.getByRole("heading", { name: "Software Solutions" })).toBeTruthy();
  });

  it("toggles accordion items with aria-expanded and shows answer text", () => {
    render(<FaqModal isOpen={true} onClose={vi.fn()} />);

    const trigger = screen.getByRole("button", {
      name: /Will I receive a certificate after completing the course\?/i,
    });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText(/A course-completion certificate is provided/i)).toBeTruthy();
  });

  it("filters questions via search and resets from empty state", () => {
    render(<FaqModal isOpen={true} onClose={vi.fn()} />);

    const search = screen.getByLabelText("Search questions") as HTMLInputElement;
    fireEvent.change(search, { target: { value: "xyznonexistent" } });

    expect(screen.getByText(/No results for "xyznonexistent"/i)).toBeTruthy();
    const clearBtn = screen.getByText("Clear search");
    fireEvent.click(clearBtn);

    expect(search.value).toBe("");
    expect(screen.getByRole("heading", { name: "Courses & Enrollment" })).toBeTruthy();
  });

  it("calls onClose on Escape key and close button click", () => {
    const onClose = vi.fn();
    render(<FaqModal isOpen={true} onClose={onClose} />);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
