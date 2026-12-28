import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Footer from "../components/Footer";
import { FAQ_CATEGORIES, TOTAL_FAQ_COUNT } from "../data/faqData";
import FaqPage from "./FaqPage";

describe("FaqPage & Footer FAQ navigation", () => {
  it("renders all categories, questions, and answers in the DOM for SEO crawlability", () => {
    render(
      <MemoryRouter initialEntries={["/frequently-asked-questions"]}>
        <FaqPage />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Frequently Asked Questions" })
    ).toBeInTheDocument();

    for (const category of FAQ_CATEGORIES) {
      expect(
        screen.getByRole("heading", { level: 2, name: category.title })
      ).toBeInTheDocument();

      for (const item of category.items) {
        expect(screen.getByRole("button", { name: item.question })).toBeInTheDocument();
        expect(screen.getByText(item.answer[0])).toBeInTheDocument();
      }
    }

    expect(screen.getByText(`Showing ${TOTAL_FAQ_COUNT} of ${TOTAL_FAQ_COUNT} questions`)).toBeInTheDocument();
  });

  it("toggles accordion questions with aria-expanded and hidden attributes", () => {
    render(
      <MemoryRouter initialEntries={["/frequently-asked-questions"]}>
        <FaqPage />
      </MemoryRouter>
    );

    const trigger = screen.getByRole("button", {
      name: "Will I receive a certificate after completing the course?",
    });
    const panelId = trigger.getAttribute("aria-controls")!;
    const panel = document.getElementById(panelId)!;

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(panel).toHaveAttribute("hidden");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(panel).not.toHaveAttribute("hidden");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(panel).toHaveAttribute("hidden");
  });

  it("filters by category and resets back to all categories", () => {
    render(
      <MemoryRouter initialEntries={["/frequently-asked-questions"]}>
        <FaqPage />
      </MemoryRouter>
    );

    fireEvent.click(
      screen.getByRole("button", { name: /02\. Software & Applications/i })
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "Software & Applications" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { level: 2, name: "General About Openroot Systems" })
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /^All Categories \(/i }));
    expect(
      screen.getByRole("heading", { level: 2, name: "General About Openroot Systems" })
    ).toBeInTheDocument();
  });

  it("searches across questions and handles empty state with Clear search", () => {
    render(
      <MemoryRouter initialEntries={["/frequently-asked-questions"]}>
        <FaqPage />
      </MemoryRouter>
    );

    const search = screen.getByLabelText("Search frequently asked questions");
    fireEvent.change(search, { target: { value: "UDYAM-WB-14-0263034" } });

    expect(
      screen.getByRole("button", { name: "What is Openroot Systems?" })
    ).toHaveAttribute("aria-expanded", "true");

    fireEvent.change(search, { target: { value: "xyznonexistentquery" } });
    expect(screen.getByText(/No questions matched/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText("Clear search"));
    expect((search as HTMLInputElement).value).toBe("");
    expect(screen.getByText(`Showing ${TOTAL_FAQ_COUNT} of ${TOTAL_FAQ_COUNT} questions`)).toBeInTheDocument();
  });

  it("opens and dismisses the mobile category drawer via Escape and category click", () => {
    render(
      <MemoryRouter initialEntries={["/frequently-asked-questions"]}>
        <FaqPage />
      </MemoryRouter>
    );

    const trigger = screen.getByRole("button", { name: "Categories" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("dialog", { name: "FAQ categories navigation" })
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(
      screen.queryByRole("dialog", { name: "FAQ categories navigation" })
    ).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(trigger);
    const drawerCatBtn = screen.getAllByRole("button", {
      name: /04\. Business Solutions & Custom Development/i,
    })[0];
    fireEvent.click(drawerCatBtn);
    expect(
      screen.queryByRole("dialog", { name: "FAQ categories navigation" })
    ).not.toBeInTheDocument();
  });

  it("renders Footer FAQs link as a real crawlable anchor to /frequently-asked-questions", () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    const faqLink = screen.getByRole("link", { name: /FAQs/i });
    expect(faqLink).toHaveAttribute("href", "/frequently-asked-questions");
  });
});
