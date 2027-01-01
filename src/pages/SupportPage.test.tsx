import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import Footer from "../components/Footer";
import * as releasesModule from "../lib/coevasReleases";
import SupportPage from "./SupportPage";

describe("SupportPage & Footer Customer Support link", () => {
  it("renders updated header, hero, 4 distribution cards, founder contact, and excludes G Drive & Privacy section", async () => {
    vi.spyOn(releasesModule, "fetchLatestCoevasRelease").mockResolvedValue({
      tagName: "v2.5.0",
      publishedAt: "2026-12-15T10:00:00Z",
      formattedDate: "Dec 15, 2026",
      htmlUrl: "https://github.com/COMEONSOM/openroot-web/releases/tag/v2.5.0",
    });

    const { container } = render(
      <MemoryRouter initialEntries={["/support"]}>
        <SupportPage />
      </MemoryRouter>
    );

    // Header navigation: Home, Softwares, All FAQs (no Contact Support nav link)
    const nav = screen.getByRole("navigation", { name: "Support navigation" });
    expect(nav).toHaveTextContent("Home");
    expect(nav).toHaveTextContent("Softwares");
    expect(nav).toHaveTextContent("All FAQs");
    expect(nav).not.toHaveTextContent("Contact Support");
    expect(screen.getByRole("link", { name: "All FAQs" })).toHaveClass(
      "support-page__nav-link--active"
    );

    // Hero actions: Email Support Team + WhatsApp Support (no Back to Main Website)
    expect(
      screen.getByRole("heading", { level: 1, name: "How Can We Help You?" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Email Support Team" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Back to Main Website/i })).not.toBeInTheDocument();

    // Dynamic GitHub latest release
    expect(
      await screen.findByText(/Latest Release: v2\.5\.0 · Dec 15, 2026/i)
    ).toBeInTheDocument();

    // 4 cards: Publisher, Supported Platform (Windows), Microsoft Store (disabled Coming Soon), GitHub Releases
    expect(screen.getByText("Windows")).toBeInTheDocument();
    const storeBtn = screen.getByRole("button", { name: /Get it from Microsoft Store/i });
    expect(storeBtn).toBeDisabled();
    expect(screen.getByText("Coming Soon")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /GitHub Releases ↗/i })).toHaveAttribute(
      "href",
      "https://github.com/COMEONSOM/openroot-web/releases"
    );
    expect(screen.queryByText(/Documentation & Terms/i)).not.toBeInTheDocument();

    // Contact section: Technical Support, Founder, WhatsApp (no raw phone number)
    expect(screen.getAllByRole("link", { name: /connect\.openroot@gmail\.com/i })[0]).toHaveAttribute(
      "href",
      "mailto:connect.openroot@gmail.com"
    );
    expect(screen.getByText("Somnath Banerjee")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "somnathbanerjee@openrootsystems.in" })
    ).toHaveAttribute("href", "mailto:somnathbanerjee@openrootsystems.in");
    expect(container.textContent).not.toContain("7866049865");

    // Excluded content checks: no G Drive Automation, no Privacy & Security section
    expect(container.textContent).not.toMatch(/G Drive|Google Drive/i);
    expect(
      screen.queryByRole("heading", { name: /Privacy & Security/i })
    ).not.toBeInTheDocument();
  });

  it("handles GitHub API failure gracefully while keeping GitHub Releases link", async () => {
    vi.spyOn(releasesModule, "fetchLatestCoevasRelease").mockRejectedValue(
      new Error("Rate limit exceeded")
    );

    render(
      <MemoryRouter initialEntries={["/support"]}>
        <SupportPage />
      </MemoryRouter>
    );

    expect(
      await screen.findByText("Release information currently unavailable")
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /GitHub Releases ↗/i })).toHaveAttribute(
      "href",
      "https://github.com/COMEONSOM/openroot-web/releases"
    );
  });

  it("toggles FAQ accordion items cleanly", () => {
    vi.spyOn(releasesModule, "fetchLatestCoevasRelease").mockResolvedValue({
      tagName: "v2.5.0",
      publishedAt: "2026-12-15T10:00:00Z",
      formattedDate: "Dec 15, 2026",
      htmlUrl: "https://github.com/COMEONSOM/openroot-web/releases/tag/v2.5.0",
    });

    render(
      <MemoryRouter initialEntries={["/support"]}>
        <SupportPage />
      </MemoryRouter>
    );

    const secondFaq = screen.getByRole("button", {
      name: /Which operating systems and media platforms are supported\?/i,
    });
    expect(secondFaq).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(secondFaq);
    expect(secondFaq).toHaveAttribute("aria-expanded", "true");
  });

  it("includes a crawlable Customer Support link to /support in the Footer and places Music Production and Watch Content under Find Me Online", () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    const sitemapNav = screen.getByRole("navigation", { name: "Site map" });
    const reachoutNav = screen.getByRole("navigation", { name: "Find me online" });

    expect(within(sitemapNav).getByRole("link", { name: /Customer Support/i })).toHaveAttribute(
      "href",
      "/support"
    );
    expect(within(sitemapNav).getByRole("link", { name: /Brand Information/i })).toHaveAttribute(
      "href",
      "/brand-information"
    );
    expect(within(sitemapNav).queryByRole("link", { name: /Music Production/i })).not.toBeInTheDocument();
    expect(within(sitemapNav).queryByRole("link", { name: /Watch Content/i })).not.toBeInTheDocument();

    const reachoutLinks = within(reachoutNav).getAllByRole("link");
    expect(reachoutLinks).toHaveLength(8);

    const musicLink = within(reachoutNav).getByRole("link", { name: /Music Production/i });
    expect(musicLink).toHaveAttribute("href", "https://www.youtube.com/@somu.youtube");
    expect(musicLink).toHaveAttribute("target", "_blank");
    expect(musicLink).toHaveAttribute("rel", "noopener noreferrer");

    const watchLink = within(reachoutNav).getByRole("link", { name: /Watch Content/i });
    expect(watchLink).toHaveAttribute("href", "https://www.youtube.com/@openrootsystems");
    expect(watchLink).toHaveAttribute("target", "_blank");
    expect(watchLink).toHaveAttribute("rel", "noopener noreferrer");
  });
});
