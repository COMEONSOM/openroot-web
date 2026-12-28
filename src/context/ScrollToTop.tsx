import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

interface ScrollRecord {
  x: number;
  y: number;
  nested?: Record<string, { top: number; left: number }>;
}

const STORAGE_KEY = "openroot_scroll_positions_v1";
const MAX_STORED_ENTRIES = 50;
const RESTORE_TIMEOUT_MS = 800;

const memoryStore = new Map<string, ScrollRecord>();

function loadStorageMap(): Map<string, ScrollRecord> {
  const map = new Map<string, ScrollRecord>(memoryStore);
  if (typeof window === "undefined") return map;

  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return map;
    const entries = JSON.parse(raw) as Array<[string, ScrollRecord]>;
    if (Array.isArray(entries)) {
      for (const [k, v] of entries) {
        if (typeof k === "string" && v && typeof v.y === "number" && !map.has(k)) {
          map.set(k, v);
        }
      }
    }
  } catch {
    // Ignore storage read errors.
  }

  return map;
}

function saveScrollRecord(key: string, record: ScrollRecord): void {
  if (!key) return;
  memoryStore.delete(key);
  memoryStore.set(key, record);

  while (memoryStore.size > MAX_STORED_ENTRIES) {
    const oldestKey = memoryStore.keys().next().value;
    if (oldestKey !== undefined) memoryStore.delete(oldestKey);
    else break;
  }

  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...memoryStore.entries()]));
  } catch {
    // Ignore storage write errors.
  }
}

function captureNestedPositions(): Record<string, { top: number; left: number }> | undefined {
  if (typeof document === "undefined") return undefined;
  const containers = document.querySelectorAll<HTMLElement>("[data-scroll-restore]");
  if (!containers.length) return undefined;

  const nested: Record<string, { top: number; left: number }> = {};
  containers.forEach((el) => {
    const id = el.dataset.scrollRestore;
    if (id) {
      nested[id] = { top: el.scrollTop, left: el.scrollLeft };
    }
  });
  return Object.keys(nested).length ? nested : undefined;
}

function restoreNestedPositions(nested?: Record<string, { top: number; left: number }>): void {
  if (!nested || typeof document === "undefined") return;
  for (const [id, pos] of Object.entries(nested)) {
    const el = document.querySelector<HTMLElement>(`[data-scroll-restore="${CSS.escape(id)}"]`);
    if (el) {
      el.scrollTop = pos.top;
      el.scrollLeft = pos.left;
    }
  }
}

function scrollToHashTarget(hash: string): boolean {
  if (!hash || typeof document === "undefined") return false;
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id) return false;
  const target = document.getElementById(id);
  if (!target) return false;
  if (typeof target.scrollIntoView === "function") {
    target.scrollIntoView({ behavior: "auto", block: "start" });
  }
  return true;
}

export default function ScrollToTop() {
  const location = useLocation();
  const navigationType = useNavigationType();

  const activeKeyRef = useRef<string>(location.key);
  const lastRecordRef = useRef<ScrollRecord>({ x: 0, y: 0 });

  // Continuously track current scroll position for the active history entry.
  useEffect(() => {
    if (typeof window === "undefined") return;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    let rafId = 0;
    const flushStorage = () => {
      rafId = 0;
      saveScrollRecord(activeKeyRef.current, lastRecordRef.current);
    };

    const scheduleCapture = () => {
      lastRecordRef.current = {
        x: window.scrollX,
        y: window.scrollY,
        nested: captureNestedPositions(),
      };
      if (!rafId) {
        rafId = requestAnimationFrame(flushStorage);
      }
    };

    const onPageHide = () => {
      saveScrollRecord(activeKeyRef.current, {
        x: window.scrollX,
        y: window.scrollY,
        nested: captureNestedPositions(),
      });
    };

    window.addEventListener("scroll", scheduleCapture, { passive: true });
    window.addEventListener("pagehide", onPageHide);
    document.addEventListener("scroll", scheduleCapture, { passive: true, capture: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCapture);
      window.removeEventListener("pagehide", onPageHide);
      document.removeEventListener("scroll", scheduleCapture, { capture: true });
    };
  }, []);

  // Restore or reset scroll on route transitions.
  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    const prevKey = activeKeyRef.current;
    if (prevKey !== location.key) {
      saveScrollRecord(prevKey, lastRecordRef.current);
      activeKeyRef.current = location.key;
    }

    if (navigationType === "POP") {
      const store = loadStorageMap();
      const saved = store.get(location.key);

      if (!saved) {
        if (location.hash) {
          requestAnimationFrame(() => scrollToHashTarget(location.hash));
        }
        return;
      }

      let cancelled = false;
      const cancelRestore = () => {
        cancelled = true;
      };

      const applySaved = () => {
        if (cancelled) return;
        const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const targetY = Math.min(saved.y, maxY);
        lastRecordRef.current = { x: saved.x, y: targetY, nested: saved.nested };
        window.scrollTo({ top: targetY, left: saved.x, behavior: "instant" as ScrollBehavior });
        restoreNestedPositions(saved.nested);
      };

      applySaved();
      const rafId = requestAnimationFrame(applySaved);

      // Re-apply as lazy-loaded Suspense content or images expand the document height.
      let observer: ResizeObserver | undefined;
      if (typeof ResizeObserver !== "undefined") {
        observer = new ResizeObserver(() => {
          if (cancelled) return;
          applySaved();
          if (document.documentElement.scrollHeight >= saved.y + window.innerHeight) {
            observer?.disconnect();
          }
        });
        observer.observe(document.documentElement);
      }

      window.addEventListener("wheel", cancelRestore, { once: true, passive: true });
      window.addEventListener("touchstart", cancelRestore, { once: true, passive: true });
      window.addEventListener("keydown", cancelRestore, { once: true, passive: true });

      const stopTimer = window.setTimeout(() => {
        cancelled = true;
        observer?.disconnect();
      }, RESTORE_TIMEOUT_MS);

      return () => {
        cancelled = true;
        cancelAnimationFrame(rafId);
        window.clearTimeout(stopTimer);
        observer?.disconnect();
        window.removeEventListener("wheel", cancelRestore);
        window.removeEventListener("touchstart", cancelRestore);
        window.removeEventListener("keydown", cancelRestore);
      };
    }

    // PUSH or REPLACE: respect hash anchors, otherwise start at top.
    if (location.hash) {
      if (scrollToHashTarget(location.hash)) return;

      let attempts = 0;
      const tryHash = () => {
        if (scrollToHashTarget(location.hash) || attempts >= 10) return;
        attempts += 1;
        requestAnimationFrame(tryHash);
      };
      const rafId = requestAnimationFrame(tryHash);
      return () => cancelAnimationFrame(rafId);
    }

    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    lastRecordRef.current = { x: 0, y: 0 };
    return undefined;
  }, [location.key, location.pathname, location.hash, navigationType]);

  return null;
}
