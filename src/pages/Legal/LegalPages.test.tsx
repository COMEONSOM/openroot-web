import { fireEvent, render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import LegalDocumentLayout from "../../components/LegalDocumentLayout";
import SoftwarePage from "../SoftwarePage";
import License from "./SoftwareLicense-coevas";
import CoevasTerms from "./coevas-legal-terms";
import Terms from "./terms";

describe("Legal pages & SoftwarePage regression suite", () => {
  it("renders all 15 sections of Media Downloader License with statutory references", () => {
    render(<License />);

    expect(
      screen.getByRole("heading", { name: "Software License & Copyright Compliance" })
    ).toBeInTheDocument();
    expect(screen.getByText("At a Glance — Three Separate Rules")).toBeInTheDocument();
    expect(screen.getByText("Introduction and Scope")).toBeInTheDocument();
    expect(screen.getByText("Unauthorized Software Licensing and Software Piracy")).toBeInTheDocument();
    expect(screen.getByText("Legal Consequences Under Indian Law")).toBeInTheDocument();
    expect(screen.getByText("Legal Notice")).toBeInTheDocument();
    expect(screen.getByText("15 sections")).toBeInTheDocument();

    const s63Link = screen.getByRole("link", { name: "Official Section 63 text" });
    expect(s63Link).toHaveAttribute(
      "href",
      "https://ipindia.gov.in/acts/copyright-act-1957/section-63-2"
    );

    const search = screen.getByLabelText("Filter document sections");
    fireEvent.change(search, { target: { value: "nonexistent-clause" } });
    expect(screen.getByText(/No sections match/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Show all sections" }));
    expect(screen.getByText("Introduction and Scope")).toBeInTheDocument();
  });

  it("opens and dismisses the mobile hamburger navigation drawer via Escape and section click", () => {
    render(<License />);

    const trigger = screen.getByRole("button", { name: /On this page/i });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("dialog", { name: "Document sections navigation" })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(
      screen.queryByRole("dialog", { name: "Document sections navigation" })
    ).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(trigger);
    const drawerSectionBtn = screen.getAllByRole("button", { name: /08\. Legal Consequences Under Indian Law/i })[0];
    fireEvent.click(drawerSectionBtn);
    expect(
      screen.queryByRole("dialog", { name: "Document sections navigation" })
    ).not.toBeInTheDocument();
  });

  it("renders Coevas Terms of Use and Terms & Conditions", () => {
    const { unmount } = render(<CoevasTerms />);
    expect(screen.getByRole("heading", { name: "Terms of Use" })).toBeInTheDocument();
    expect(screen.getByText("Eligibility")).toBeInTheDocument();
    unmount();

    render(<Terms />);
    expect(screen.getByRole("heading", { name: "Terms & Conditions" })).toBeInTheDocument();
    expect(screen.getByText("Acceptance of Terms")).toBeInTheDocument();
  });

  it("renders controlled fallback when legal sections are empty", () => {
    render(
      <LegalDocumentLayout
        logoSrc="/logo.png"
        title="Empty Legal Doc"
        descriptions={["Test"]}
        sections={[]}
        copyrightText="© 2026 Openroot Systems. All rights reserved."
      />
    );
    expect(screen.getByText("This legal document is currently unavailable.")).toBeInTheDocument();
  });

  it("keeps Media Downloader action buttons grouped separately from async status text", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            tag_name: "v1.4.0",
            published_at: "2026-10-24T00:00:00Z",
            created_at: "2026-10-24T00:00:00Z",
            draft: false,
            prerelease: false,
            assets: [
              {
                name: "CoevasTerminalSetup-1.4.0.exe",
                browser_download_url:
                  "https://github.com/COMEONSOM/openroot-web/releases/download/v1.4.0/CoevasTerminalSetup-1.4.0.exe",
                content_type: "application/octet-stream",
              },
            ],
          },
        ],
      })
    );

    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/softwares/coevas-terminal"]}>
          <Routes>
            <Route path="/softwares/:slug" element={<SoftwarePage />} />
          </Routes>
        </MemoryRouter>
      </HelmetProvider>
    );

    const buttonGroup = container.querySelector(".sp-hero-action-buttons");
    const notesGroup = container.querySelector(".sp-hero-action-notes");

    expect(buttonGroup).toBeTruthy();
    expect(notesGroup).toBeTruthy();
    expect(buttonGroup?.querySelector("#coevas-download-status")).toBeNull();
    expect(notesGroup?.querySelector("#coevas-download-status")).toBeTruthy();
    expect(await screen.findByText(/Latest build: v1\.4\.0/)).toBeInTheDocument();

    vi.unstubAllGlobals();
  });
});
