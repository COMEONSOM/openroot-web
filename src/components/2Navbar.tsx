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
  useMemo,
  useRef,
  memo,
} from "react";

import { useLocation, useNavigate } from "react-router-dom";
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
// SECTION 5: QUICK ACCESS DISCOVERY METADATA & CARD
// ─────────────────────────────────────────────────────────────

type QuickAccessCategory =
  | "All"
  | "Jobs & Career"
  | "Learning"
  | "Software & AI"
  | "Utilities"
  | "Business";

const QUICK_ACCESS_CATEGORIES: readonly QuickAccessCategory[] = [
  "All",
  "Jobs & Career",
  "Learning",
  "Software & AI",
  "Utilities",
  "Business",
];

interface QuickAccessMeta {
  title: string;
  subtitle: string;
  category: Exclude<QuickAccessCategory, "All">;
  destinationTag: string;
}

const QUICK_ACCESS_META: Record<string, QuickAccessMeta> = {
  newsletter: {
    title: "Jobs & Career Resources",
    subtitle: "Govt, PSU & state job portals, exams & Openroot NewsLetter",
    category: "Jobs & Career",
    destinationTag: "Portal · Login",
  },
  "openroot-training": {
    title: "Openroot Training",
    subtitle: "Prompt engineering, AI workflows & investing courses",
    category: "Learning",
    destinationTag: "Courses · Login",
  },
  "software-as-a-service": {
    title: "Openroot Services",
    subtitle: "Custom websites, web apps & automation for MSMEs",
    category: "Business",
    destinationTag: "Services",
  },
  "oblique-ai": {
    title: "Oblique AI",
    subtitle: "Financial AI engines for pricing, stocks, wealth & loans",
    category: "Software & AI",
    destinationTag: "External App ↗",
  },
  "travel-expense-manager": {
    title: "Travel Expense Manager",
    subtitle: "Split group trip costs, settle balances & export PDFs",
    category: "Utilities",
    destinationTag: "Web + APK · Login",
  },
  "coevas-terminal": {
    title: "Media Downloader",
    subtitle: "Coevas Terminal desktop app for YouTube & social media",
    category: "Software & AI",
    destinationTag: "Windows App",
  },
  "makaut-grade-pro": {
    title: "MAKAUT Grade Pro",
    subtitle: "Official SGPA, YGPA, DGPA & CGPA to percentage tool",
    category: "Learning",
    destinationTag: "Student Tool · Login",
  },
  "gdrive-web-extension": {
    title: "G Drive Automation",
    subtitle: "Bulk file renaming & cleanup Chrome extension",
    category: "Utilities",
    destinationTag: "Chrome Extension ↗",
  },
};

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
  const meta = QUICK_ACCESS_META[slug];

  return (
    <button
      className={`software-btn ot-focus-brand ot-active-scale ${badgeText ? "software-btn--has-badge" : ""
        }`}
      onClick={onClick}
      onMouseMove={onMouseMove}
      type="button"
      aria-label={`${meta?.title ?? name} — ${meta?.subtitle ?? ""}`}
    >
      {badgeText ? (
        <span className="software-badge">
          {badgeText}
        </span>
      ) : null}

      <div className="software-icon" aria-hidden="true">
        {iconMap[slug]}
      </div>

      <span className="software-name">{meta?.title ?? name}</span>
      {meta?.subtitle && (
        <span className="software-desc">{meta.subtitle}</span>
      )}
      {meta?.destinationTag && (
        <span className="software-dest">{meta.destinationTag}</span>
      )}
    </button>
  );
});

SoftwareButton.displayName = "SoftwareButton";

// ─────────────────────────────────────────────────────────────
// SECTION 6: MAIN NAVBAR COMPONENT
// ─────────────────────────────────────────────────────────────

const QA_STATE_STORAGE_KEY = "openroot_qa_state_v1";

function readQuickAccessState(key: string): { category: QuickAccessCategory; query: string } {
  if (typeof window === "undefined") return { category: "All", query: "" };
  try {
    const raw = sessionStorage.getItem(QA_STATE_STORAGE_KEY);
    if (!raw) return { category: "All", query: "" };
    const map = JSON.parse(raw) as Record<string, { category?: QuickAccessCategory; query?: string }>;
    const saved = map[key];
    const validCat = QUICK_ACCESS_CATEGORIES.includes(saved?.category as QuickAccessCategory)
      ? (saved.category as QuickAccessCategory)
      : "All";
    return {
      category: validCat,
      query: typeof saved?.query === "string" ? saved.query : "",
    };
  } catch {
    return { category: "All", query: "" };
  }
}

function writeQuickAccessState(key: string, category: QuickAccessCategory, query: string): void {
  if (typeof window === "undefined" || !key) return;
  try {
    const raw = sessionStorage.getItem(QA_STATE_STORAGE_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, { category: QuickAccessCategory; query: string }>) : {};
    map[key] = { category, query };
    const keys = Object.keys(map);
    if (keys.length > 30) {
      delete map[keys[0]];
    }
    sessionStorage.setItem(QA_STATE_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage write errors.
  }
}

export default function Navbar() {
  const location = useLocation();
  const [viewportWidth, setViewportWidth] =
    useState<number>(getInitialWidth);
  const [activeCategory, setActiveCategory] =
    useState<QuickAccessCategory>(() => readQuickAccessState(location.key).category);
  const [searchQuery, setSearchQuery] = useState(
    () => readQuickAccessState(location.key).query
  );

  const navigate = useNavigate();

  useEffect(() => {
    const saved = readQuickAccessState(location.key);
    setActiveCategory(saved.category);
    setSearchQuery(saved.query);
  }, [location.key]);

  useEffect(() => {
    writeQuickAccessState(location.key, activeCategory, searchQuery);
  }, [location.key, activeCategory, searchQuery]);

  const isCompactMode =
    viewportWidth > 0 && viewportWidth < 1400;

  const allQuickAccessItems = useMemo(() => {
    const baseItems: Array<{ slug: string; name: string; badgeText?: string; description: string }> = [];
    for (const app of softwareList) {
      if (app.slug === SOFTWARE_AS_A_SERVICE_SLUG) continue;
      baseItems.push({
        slug: app.slug,
        name: app.name,
        badgeText: app.badgeText,
        description: app.description,
      });
      if (app.slug === "openroot-training") {
        baseItems.push({
          slug: SOFTWARE_AS_A_SERVICE_SLUG,
          name: "Openroot Services",
          description: "Custom software, websites, desktop apps, and business automation.",
        });
      }
    }
    return baseItems;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allQuickAccessItems.filter((item) => {
      const meta = QUICK_ACCESS_META[item.slug];
      if (activeCategory !== "All" && meta?.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        (meta?.title.toLowerCase().includes(q) ?? false) ||
        (meta?.subtitle.toLowerCase().includes(q) ?? false) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [allQuickAccessItems, activeCategory, searchQuery]);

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
        className={`navbar ${isCompactMode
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
            <div className="software-header-copy">
              <h2 className="navbar-title">
                Quick Access
              </h2>
              <p className="navbar-subtitle">
                Jump straight to job portals, courses, free utilities, external AI apps, and business services.
              </p>
            </div>

            <div className="navbar-search-wrap">
              <input
                type="search"
                className="navbar-search"
                placeholder="Search tools, jobs, courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search Openroot resources and tools"
              />
            </div>
          </div>

          <div className="navbar-filters" role="group" aria-label="Filter resources by category">
            {QUICK_ACCESS_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`navbar-filter-btn${activeCategory === category ? " is-active" : ""}`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredItems.length === 0 ? (
            <div className="navbar-empty">
              <p>No resources match &ldquo;{searchQuery}&rdquo; in {activeCategory}.</p>
              <button
                type="button"
                className="navbar-filter-btn is-active"
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
              >
                Show all resources
              </button>
            </div>
          ) : (
            <div
              className={`released-softwares ${isCompactMode
                  ? "released-softwares--compact"
                  : ""
                }`}
            >
              {filteredItems.map((item) => (
                <SoftwareButton
                  key={item.slug}
                  slug={item.slug}
                  name={item.name}
                  badgeText={item.badgeText}
                  onClick={() =>
                    item.slug === SOFTWARE_AS_A_SERVICE_SLUG
                      ? goToSoftwareAsAService()
                      : goTo(item.slug)
                  }
                  onMouseMove={handleMouseMove}
                />
              ))}
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
