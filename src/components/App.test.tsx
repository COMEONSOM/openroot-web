import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import App from "../App";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "../context/ThemeContext";

describe("App", () => {
  it("renders without crashing", () => {
    window.history.pushState({}, "", "/");
    const { container } = render(
      <HelmetProvider>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </HelmetProvider>
    );

    expect(container).toBeTruthy();
  });

  it("renders the License page on /license without an infinite redirect loop", async () => {
    window.history.pushState({}, "", "/license");
    render(
      <HelmetProvider>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </HelmetProvider>
    );

    expect(
      await screen.findByRole("heading", { name: "Software License & Copyright Compliance" })
    ).toBeInTheDocument();
  });

  it("canonicalizes /License to /license and renders the License page", async () => {
    window.history.pushState({}, "", "/License");
    render(
      <HelmetProvider>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </HelmetProvider>
    );

    expect(
      await screen.findByRole("heading", { name: "Software License & Copyright Compliance" })
    ).toBeInTheDocument();
    expect(window.location.pathname).toBe("/license");
  });

  it("renders standalone /login page without dialog overlay and canonicalizes /userlogin", async () => {
    window.history.pushState({}, "", "/userlogin");
    render(
      <HelmetProvider>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </HelmetProvider>
    );

    expect(
      await screen.findByRole("heading", { name: "Welcome to the world of smart people." })
    ).toBeInTheDocument();
    expect(window.location.pathname).toBe("/login");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveClass("openrootSystems-auth");
  });

  it("renders standalone /frequently-asked-questions page directly", async () => {
    window.history.pushState({}, "", "/frequently-asked-questions");
    render(
      <HelmetProvider>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </HelmetProvider>
    );

    expect(
      await screen.findByRole("heading", { level: 1, name: "Frequently Asked Questions" })
    ).toBeInTheDocument();
  });

  it("redirects /openroot-systems to /brand-information and preserves existing H1", async () => {
    window.history.pushState({}, "", "/openroot-systems");
    render(
      <HelmetProvider>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </HelmetProvider>
    );

    expect(
      await screen.findByRole("heading", { level: 1, name: "Openroot Systems" })
    ).toBeInTheDocument();
    expect(window.location.pathname).toBe("/brand-information");
  });
});
