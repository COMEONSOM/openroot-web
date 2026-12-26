// src/main.tsx
import ReactDOM from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "./context/ThemeContext";
import App from "./App";
import "./index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

ReactDOM.createRoot(rootElement).render(
  <HelmetProvider>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </HelmetProvider>
);

if (typeof window !== "undefined") {
  let loaded = false;
  const loadAnalytics = () => {
    if (loaded) return;
    loaded = true;
    void import("./lib/firebaseAnalytics")
      .then(({ initAnalytics }) => initAnalytics())
      .catch(() => {
        // Analytics is non-critical; ignore load failures.
      });
  };

  const scheduleAfterLoad = () => {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(loadAnalytics, { timeout: 4000 });
    } else {
      setTimeout(loadAnalytics, 2500);
    }
  };

  if (document.readyState === "complete") {
    scheduleAfterLoad();
  } else {
    window.addEventListener("load", scheduleAfterLoad, { once: true });
  }

  window.addEventListener("pointerdown", loadAnalytics, { once: true, passive: true });
  window.addEventListener("keydown", loadAnalytics, { once: true, passive: true });
}
