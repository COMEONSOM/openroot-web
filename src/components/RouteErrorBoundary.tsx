import React from "react";

interface State {
  hasError: boolean;
}

export default class RouteErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error("Route rendering error:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          style={{
            minHeight: "60vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            textAlign: "center",
            gap: "1rem",
            backgroundColor: "var(--ot-bg, #ffffff)",
            color: "var(--ot-text, #101319)",
          }}
        >
          <h1 style={{ margin: 0, fontSize: "1.5rem" }}>Something went wrong</h1>
          <p style={{ margin: 0, maxWidth: "44ch", opacity: 0.8 }}>
            This section could not be displayed right now. You can reload the page or return to the homepage.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                padding: "0.6rem 1.2rem",
                border: "1px solid currentColor",
                background: "transparent",
                color: "inherit",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Reload Page
            </button>
            <a
              href="/"
              style={{
                padding: "0.6rem 1.2rem",
                border: "1px solid var(--ot-button-blue, #4169E1)",
                background: "var(--ot-button-blue, #4169E1)",
                color: "#ffffff",
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              Go Home
            </a>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
