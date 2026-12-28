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
});
