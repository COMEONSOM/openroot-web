// ============================================================
// NAVBAR COMPONENT — CLEANED & OPTIMIZED
// VIEW MORE / OVERLAY SYSTEM REMOVED
// ============================================================

import "./styles/Navbar.css";
import { softwareList } from "../data/softwareList";

import {
  useState,
  useEffect,
  useCallback,
  useRef,
  memo,
} from "react";

import { useNavigate } from "react-router-dom";
import React from "react";

// ─────────────────────────────────────────────────────────────
// SECTION 1: SECURITY CONSTANTS
// ─────────────────────────────────────────────────────────────

const ALLOWED_SLUGS = new Set([
  "travel-expense-manager",
  "oblique-ai",
  "newsletter",
  "openroot-training",
  "coevas-terminal",
  "makaut-grade-pro",
  "gdrive-web-extension",
  "software-as-a-service",
]);

function isSafeInternalSlug(slug: string): boolean {
  if (typeof slug !== "string") return false;
  if (!/^[a-z0-9-]{1,64}$/.test(slug)) return false;

  return ALLOWED_SLUGS.has(slug);
}

function safeJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/<\/script>/gi, "<\\/script>");
}

// ─────────────────────────────────────────────────────────────
// SECTION 2: SVG ICONS
// ─────────────────────────────────────────────────────────────

const Icons = {
  ObliqueAI: (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="2.5" />
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="6" r="2" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />

      <path
        d="M6 6L12 12M18 6L12 12M6 18L12 12M18 18L12 12"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  ),

  Training: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="5" width="18" height="12" rx="2" />

      <path
        d="M8 21h8"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />

      <circle cx="12" cy="11" r="2.5" />
    </svg>
  ),

  travelExpense: (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 15h18v5H3v-5Zm2 2v1h14v-1H5Z" />
      <path d="M6 10h12l2 3H4l2-3Z" />
      <circle cx="8" cy="20" r="1" />
      <circle cx="16" cy="20" r="1" />
      <path d="M2 5h8v2H2V5Zm10 0h3v2h-3V5Zm5 0h5v2h-5V5Z" />
      <path d="M20 12l2-2-1.5-1.5-2 2L20 12Z" />
    </svg>
  ),

  Coevas: (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="3" width="18" height="14" rx="3" />

      <path d="M10 7l5 3-5 3z" />

      <path d="M12 17v4" />

      <path d="M9.5 19.5L12 22l2.5-2.5" />
    </svg>
  ),

  NewsLetter: (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 4a1 1 0 0 0-1 1v3h3l4 4 2-2-3-3h3V5a1 1 0 0 0-1-1H6zM18 20a1 1 0 0 0 1-1v-3h-3l-4-4-2 2 3 3H8v3a1 1 0 0 0 1 1h8z" />
    </svg>
  ),

  makaut: (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="5" y1="19" x2="19" y2="5" />
      <circle cx="7.5" cy="7.5" r="2.5" />
      <circle cx="16.5" cy="16.5" r="2.5" />
    </svg>
  ),

  gdrive: (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17.5 9a3.5 3.5 0 0 1 .5 7H7z" />

      <path d="M12 11.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm0-3l.6 1.4 1.5.3-1.1 1.1.3 1.5-1.3-.7-1.3.7.3-1.5-1.1-1.1 1.5-.3.6-1.4z" />
    </svg>
  ),

  softwareAsAService: (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <rect x="3" y="3" width="7" height="7" rx="2" />
    <rect x="14" y="3" width="7" height="7" rx="2" />
    <rect x="3" y="14" width="7" height="7" rx="2" />
    <path d="M17.5 14v7" />
    <path d="M14 17.5h7" />
  </svg>
),

};

const iconMap: Record<string, React.ReactNode> = {
  "travel-expense-manager": Icons.travelExpense,
  "oblique-ai": Icons.ObliqueAI,
  "newsletter": Icons.NewsLetter,
  "openroot-training": Icons.Training,
  "coevas-terminal": Icons.Coevas,
  "makaut-grade-pro": Icons.makaut,
  "gdrive-web-extension": Icons.gdrive,
  "software-as-a-service": Icons.softwareAsAService,
};

// ─────────────────────────────────────────────────────────────
// SECTION 3: SEO DATA
// ─────────────────────────────────────────────────────────────

const SITELINK_PAGES = [
  { name: "Oblique AI by Openroot Systems", url: "https://openrootsystems.in/softwares/oblique-ai" },
  { name: "Newsletter", url: "https://openrootsystems.in/softwares/newsletter" },
  { name: "MAKAUT Grade Calculator", url: "https://openrootsystems.in/softwares/makaut-grade-pro" },
  { name: "Travel Expense Manager", url: "https://openrootsystems.in/softwares/travel-expense-manager" },
  { name: "Openroot Training", url: "https://openrootsystems.in/openroot-training" },
  { name: "Openroot Services", url: "https://openrootsystems.in/software-solutions" },
  { name: "Coevas Terminal", url: "https://openrootsystems.in/softwares/coevas-terminal" },
  { name: "Openroot G Drive Automation System", url: "https://openrootsystems.in/softwares/gdrive-web-extension" },
  { name: "Certificate Verification", url: "https://openrootsystems.in/certificate-verification" },
  { name: "Software Hub", url: "https://openrootsystems.in/softwares" },
] as const;

const siteNavSchema = {
  "@context": "https://schema.org",
  "@type": "SiteLinksSearchBox",

  url: "https://openrootsystems.in",

  potentialAction: {
    "@type": "SearchAction",

    target: {
      "@type": "EntryPoint",
      urlTemplate:
        "https://openrootsystems.in/softwares?q={search_term_string}",
    },

    "query-input": "required name=search_term_string",
  },
} as const;

const SOFTWARE_AS_A_SERVICE_SLUG = "software-as-a-service" as const;
const SOFTWARE_AS_A_SERVICE_PATH = "/software-solutions" as const;

const siteNavigationSchema = {
  "@context": "https://schema.org",

  "@type": "ItemList",

  name: "Openroot Systems – Main Navigation",

  itemListElement: SITELINK_PAGES.map((page, i) => ({
    "@type": "SiteNavigationElement",
    position: i + 1,
    name: page.name,
    url: page.url,
  })),
} as const;

// ─────────────────────────────────────────────────────────────
// SECTION 4: RESPONSIVE HELPERS
// ─────────────────────────────────────────────────────────────

function getInitialWidth(): number {
  if (typeof window === "undefined") return 0;

  return window.innerWidth;
}

// ─────────────────────────────────────────────────────────────
// SECTION 5: SOFTWARE BUTTON
// ─────────────────────────────────────────────────────────────

const SoftwareButton = memo(function SoftwareButton({
  slug,
  name,
  badgeText,
  onClick,
  onMouseMove,
}: {
  slug: string;
  name: string;
  badgeText?: string;
  onClick: () => void;
  onMouseMove: (
    e: React.MouseEvent<HTMLButtonElement>
  ) => void;
}) {
  if (!ALLOWED_SLUGS.has(slug)) return null;

  return (
    <button
      className={`software-btn ot-focus-brand ot-active-scale ${
        badgeText ? "software-btn--has-badge" : ""
      }`}
      onClick={onClick}
      onMouseMove={onMouseMove}
      type="button"
    >
      {badgeText ? (
        <span className="software-badge">
          {badgeText}
        </span>
      ) : null}

      <div className="software-icon" aria-hidden="true">
        {iconMap[slug]}
      </div>

      <span className="software-name">{name}</span>
    </button>
  );
});

SoftwareButton.displayName = "SoftwareButton";

// ─────────────────────────────────────────────────────────────
// SECTION 6: MAIN NAVBAR COMPONENT
// ─────────────────────────────────────────────────────────────

export default function Navbar() {
  const [viewportWidth, setViewportWidth] =
    useState<number>(getInitialWidth);

  const navigate = useNavigate();

  const isCompactMode =
    viewportWidth > 0 && viewportWidth < 1400;

  // Openroot Services is a special navigation entry, not a softwareList record.
  // Filtering it here also prevents duplicates if it was accidentally added
  // to softwareList while maintaining the requested visual position below.
  const visibleSoftwares = softwareList.filter(
    (app) => app.slug !== SOFTWARE_AS_A_SERVICE_SLUG
  );

  const goTo = useCallback(
    (slug: string) => {
      if (!isSafeInternalSlug(slug)) {
        console.warn(
          "[Navbar] Blocked navigation to invalid slug."
        );

        return;
      }

      navigate(`/softwares/${slug}`);
    },
    [navigate]
  );

  const goToSoftwareAsAService = useCallback(() => {
    navigate(SOFTWARE_AS_A_SERVICE_PATH);
  }, [navigate]);

  const moveRafRef = useRef<number>(0);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const target = e.currentTarget;
      const clientX = e.clientX;
      const clientY = e.clientY;
      cancelAnimationFrame(moveRafRef.current);
      moveRafRef.current = requestAnimationFrame(() => {
        const rect = target.getBoundingClientRect();
        target.style.setProperty("--x", `${clientX - rect.left}px`);
        target.style.setProperty("--y", `${clientY - rect.top}px`);
      });
    },
    []
  );

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };

    window.addEventListener(
      "resize",
      handleResize,
      { passive: true }
    );

    return () => {
      cancelAnimationFrame(moveRafRef.current);
      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, []);

  return (
    <>
      <script type="application/ld+json">
        {safeJsonLd(siteNavSchema)}
      </script>

      <script type="application/ld+json">
        {safeJsonLd(siteNavigationSchema)}
      </script>

      <nav
        id="released-softwares-section"
        className={`navbar ${
          isCompactMode
            ? "navbar--compact"
            : ""
        }`}
        aria-label="Released Softwares"
      >
        <div
          className="sr-only"
          aria-hidden="true"
        >
          {SITELINK_PAGES.map((page) => (
            <a
              key={page.url}
              href={page.url}
              tabIndex={-1}
            >
              {page.name}
            </a>
          ))}
        </div>

        <div className="navbar-content">
          <div className="software-header">
            <h2 className="navbar-title">
              Quick Access
            </h2>
          </div>

          <div
            className={`released-softwares ${
              isCompactMode
                ? "released-softwares--compact"
                : ""
            }`}
          >
            {visibleSoftwares.map((app) => (
              <React.Fragment key={app.slug}>
                <SoftwareButton
                  slug={app.slug}
                  name={app.name}
                  badgeText={app.badgeText}
                  onClick={() => goTo(app.slug)}
                  onMouseMove={handleMouseMove}
                />

                {app.slug === "openroot-training" && (
                  <SoftwareButton
                    slug={SOFTWARE_AS_A_SERVICE_SLUG}
                    name="Openroot Services"
                    onClick={goToSoftwareAsAService}
                    onMouseMove={handleMouseMove}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
