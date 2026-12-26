// ===============================================
// PURE INTERSECTION OBSERVER HOOK (REACT 19 SAFE)
// ===============================================
import { useState, useEffect, useRef } from "react";
import type React from "react";

type UseInViewOptions = IntersectionObserverInit;

export default function useInView<T extends HTMLElement = HTMLElement>(
  options: UseInViewOptions = {},
): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  const { root, rootMargin, threshold = 0.2 } = options;
  const thresholdKey = Array.isArray(threshold) ? threshold.join(",") : String(threshold);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);

          // Unobserve after first trigger for performance
          observer.unobserve(entry.target);
        }
      },
      {
        root,
        rootMargin,
        threshold: thresholdKey.includes(",")
          ? thresholdKey.split(",").map(Number)
          : Number(thresholdKey),
      },
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [root, rootMargin, thresholdKey]);

  return [ref, inView];
}
