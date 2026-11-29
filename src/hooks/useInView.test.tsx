import { act, fireEvent, render } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import useInView from "./useInView";

describe("useInView", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("keeps its observer when equivalent options are passed and reports visibility", () => {
    const observers: Array<{
      callback: IntersectionObserverCallback;
      options?: IntersectionObserverInit;
      observe: ReturnType<typeof vi.fn>;
      unobserve: ReturnType<typeof vi.fn>;
      disconnect: ReturnType<typeof vi.fn>;
    }> = [];

    class IntersectionObserverMock {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();

      constructor(
        callback: IntersectionObserverCallback,
        options?: IntersectionObserverInit,
      ) {
        observers.push({
          callback,
          options,
          observe: this.observe,
          unobserve: this.unobserve,
          disconnect: this.disconnect,
        });
      }
    }

    vi.stubGlobal("IntersectionObserver", IntersectionObserverMock);

    function Probe() {
      const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.5 });
      const [renderCount, setRenderCount] = useState(0);

      return (
        <>
          <div ref={ref} data-testid="observed" data-visible={inView} />
          <button onClick={() => setRenderCount((count) => count + 1)}>
            Render {renderCount}
          </button>
        </>
      );
    }

    const { getByRole, getByTestId } = render(<Probe />);
    fireEvent.click(getByRole("button"));

    expect(observers).toHaveLength(1);
    expect(observers[0].options).toEqual({
      root: undefined,
      rootMargin: undefined,
      threshold: 0.5,
    });

    const target = getByTestId("observed");
    act(() => {
      observers[0].callback(
        [{ isIntersecting: true, target } as unknown as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });

    expect(target).toHaveAttribute("data-visible", "true");
    expect(observers[0].unobserve).toHaveBeenCalledWith(target);
  });
});
