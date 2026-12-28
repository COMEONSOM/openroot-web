import { act, fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, Link, RouterProvider, Outlet } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ScrollToTop from "./ScrollToTop";

function RootLayout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

describe("ScrollToTop navigation & scroll restoration", () => {
  let scrollXValue = 0;
  let scrollYValue = 0;

  beforeEach(() => {
    sessionStorage.clear();
    scrollXValue = 0;
    scrollYValue = 0;

    Object.defineProperty(window, "scrollX", {
      configurable: true,
      get: () => scrollXValue,
    });
    Object.defineProperty(window, "scrollY", {
      configurable: true,
      get: () => scrollYValue,
    });
    Object.defineProperty(document.documentElement, "scrollHeight", {
      configurable: true,
      get: () => 4000,
    });
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      get: () => 800,
    });

    vi.stubGlobal(
      "scrollTo",
      vi.fn((opts?: ScrollToOptions | number, y?: number) => {
        if (typeof opts === "object" && opts !== null) {
          scrollXValue = opts.left ?? 0;
          scrollYValue = opts.top ?? 0;
        } else if (typeof opts === "number") {
          scrollXValue = opts;
          scrollYValue = y ?? 0;
        }
      })
    );
  });

  it("restores previous scroll position on POP (Back) and resets to 0 on PUSH", async () => {
    const router = createMemoryRouter(
      [
        {
          element: <RootLayout />,
          children: [
            {
              path: "/",
              element: (
                <div>
                  <h1>Home</h1>
                  <Link to="/founder">Founder Details</Link>
                </div>
              ),
            },
            {
              path: "/founder",
              element: (
                <div>
                  <h1>Founder</h1>
                  <Link to="/terms">Terms</Link>
                </div>
              ),
            },
            {
              path: "/terms",
              element: <h1>Terms</h1>,
            },
          ],
        },
      ],
      { initialEntries: ["/"] }
    );

    render(<RouterProvider router={router} />);

    // User scrolls near the bottom of Home.
    act(() => {
      scrollYValue = 1450;
      window.dispatchEvent(new Event("scroll"));
    });

    // Navigate PUSH to /founder -> should start at top (0).
    await act(async () => {
      fireEvent.click(screen.getByRole("link", { name: "Founder Details" }));
    });
    expect(router.state.location.pathname).toBe("/founder");
    expect(scrollYValue).toBe(0);

    // Scroll on /founder, then PUSH to /terms.
    act(() => {
      scrollYValue = 620;
      window.dispatchEvent(new Event("scroll"));
    });
    await act(async () => {
      fireEvent.click(screen.getByRole("link", { name: "Terms" }));
    });
    expect(router.state.location.pathname).toBe("/terms");
    expect(scrollYValue).toBe(0);

    // Browser Back (POP) to /founder -> restores 620.
    await act(async () => {
      await router.navigate(-1);
    });
    expect(router.state.location.pathname).toBe("/founder");
    expect(scrollYValue).toBe(620);

    // Browser Back (POP) to / -> restores 1450.
    await act(async () => {
      await router.navigate(-1);
    });
    expect(router.state.location.pathname).toBe("/");
    expect(scrollYValue).toBe(1450);

    // Browser Forward (POP) to /founder -> restores 620.
    await act(async () => {
      await router.navigate(1);
    });
    expect(router.state.location.pathname).toBe("/founder");
    expect(scrollYValue).toBe(620);
  });

  it("scrolls to hash target on PUSH navigation", async () => {
    const scrollIntoViewMock = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoViewMock;

    const router = createMemoryRouter(
      [
        {
          element: <RootLayout />,
          children: [
            {
              path: "/",
              element: (
                <div>
                  <div id="user-pathways" />
                  <Link to="/founder">Founder</Link>
                </div>
              ),
            },
            {
              path: "/founder",
              element: <Link to="/#user-pathways">Back to Pathways</Link>,
            },
          ],
        },
      ],
      { initialEntries: ["/founder"] }
    );

    render(<RouterProvider router={router} />);

    await act(async () => {
      fireEvent.click(screen.getByRole("link", { name: "Back to Pathways" }));
    });

    expect(router.state.location.pathname).toBe("/");
    expect(router.state.location.hash).toBe("#user-pathways");
    expect(scrollIntoViewMock).toHaveBeenCalled();
  });
});
