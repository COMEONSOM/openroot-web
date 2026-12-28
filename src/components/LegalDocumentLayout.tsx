import React, { useEffect, useMemo, useRef, useState } from "react";
import "./styles/LegalDocument.css";

export interface LegalSection {
  id: string;
  title: string;
  subtitle?: string;
  content?: string | string[];
  list?: string[];
  extra?: React.ReactNode;
}

interface LegalDocumentLayoutProps {
  logoSrc: string;
  brandName?: string;
  brandSub?: string;
  title: string;
  descriptions: string[];
  badges?: string[];
  summary?: React.ReactNode;
  sections: LegalSection[];
  footerNote?: string;
  footerContactLabel?: string;
  footerContactHref?: string;
  footerContactText?: string;
  copyrightText: string;
}

export default function LegalDocumentLayout({
  logoSrc,
  brandName = "Openroot Systems",
  brandSub,
  title,
  descriptions,
  badges = [],
  summary,
  sections,
  footerNote,
  footerContactLabel,
  footerContactHref,
  footerContactText,
  copyrightText,
}: LegalDocumentLayoutProps) {
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);

  const visibleSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sections;
    return sections.filter((section) => {
      const titleMatch = section.title.toLowerCase().includes(q);
      const contentStr = Array.isArray(section.content)
        ? section.content.join(" ")
        : section.content ?? "";
      const contentMatch = contentStr.toLowerCase().includes(q);
      const listMatch = (section.list ?? []).some((item) =>
        item.toLowerCase().includes(q)
      );
      return titleMatch || contentMatch || listMatch;
    });
  }, [sections, query]);

  // Lock background scroll and manage Escape + focus when mobile drawer is open.
  useEffect(() => {
    if (!drawerOpen || typeof document === "undefined") return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawerCloseRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        requestAnimationFrame(() => mobileTriggerRef.current?.focus());
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const closeDrawer = () => {
    setDrawerOpen(false);
    requestAnimationFrame(() => mobileTriggerRef.current?.focus());
  };

  const navigateToSection = (sectionId: string | null) => {
    setActiveSectionId(sectionId);
    setDrawerOpen(false);

    if (sectionId === null) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    requestAnimationFrame(() => {
      const el = document.getElementById(`legal-section-${sectionId}`);
      if (el && typeof el.scrollIntoView === "function") {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  const renderTocContents = (searchInputId: string) => (
    <>
      <p className="legal-doc__toc-title">Contents</p>
      <input
        id={searchInputId}
        type="search"
        className="legal-doc__search"
        placeholder="Filter sections..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Filter document sections"
      />

      <nav className="legal-doc__toc-list" aria-label="Section links">
        <button
          type="button"
          className={`legal-doc__toc-btn${activeSectionId === null ? " is-active" : ""}`}
          onClick={() => navigateToSection(null)}
        >
          All Sections ({sections.length})
        </button>
        {sections.map((section, idx) => (
          <button
            key={section.id}
            type="button"
            className={`legal-doc__toc-btn${activeSectionId === section.id ? " is-active" : ""}`}
            onClick={() => navigateToSection(section.id)}
          >
            {String(idx + 1).padStart(2, "0")}. {section.title}
          </button>
        ))}
      </nav>
    </>
  );

  return (
    <div className="legal-doc">
      {/* Mobile hamburger navigation bar */}
      <div className="legal-doc__mobile-bar">
        <button
          ref={mobileTriggerRef}
          type="button"
          className="legal-doc__mobile-trigger"
          aria-expanded={drawerOpen}
          aria-controls="legal-toc-drawer"
          onClick={() => setDrawerOpen(true)}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
          On this page
        </button>
        <span className="legal-doc__mobile-count">
          {sections.length} sections
        </span>
      </div>

      {/* Mobile navigation drawer */}
      {drawerOpen && (
        <div
          className="legal-doc__drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <div
            id="legal-toc-drawer"
            className="legal-doc__drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Document sections navigation"
          >
            <div className="legal-doc__drawer-head">
              <strong>On this page</strong>
              <button
                ref={drawerCloseRef}
                type="button"
                className="legal-doc__drawer-close"
                onClick={closeDrawer}
                aria-label="Close section navigation"
              >
                ×
              </button>
            </div>
            {renderTocContents("legal-toc-search-mobile")}
          </div>
        </div>
      )}

      <div className="legal-doc__wrap">
        <aside className="legal-doc__toc" aria-label="Document sections">
          {renderTocContents("legal-toc-search-desktop")}
        </aside>

        <main className="legal-doc__main">
          <header className="legal-doc__header">
            <div className="legal-doc__brand">
              <img
                src={logoSrc}
                alt={brandName}
                className="legal-doc__logo"
                width={36}
                height={36}
              />
              <div>
                <div className="legal-doc__brand-name">{brandName}</div>
                {brandSub && (
                  <div className="legal-doc__brand-sub">{brandSub}</div>
                )}
              </div>
            </div>

            <h1 className="legal-doc__title">{title}</h1>

            {descriptions.map((desc, idx) => (
              <p key={idx} className="legal-doc__desc">
                {desc}
              </p>
            ))}

            {badges.length > 0 && (
              <div className="legal-doc__badges">
                {badges.map((badge) => (
                  <span key={badge} className="legal-doc__badge">
                    {badge}
                  </span>
                ))}
              </div>
            )}
          </header>

          {summary && (
            <aside className="legal-doc__summary" aria-label="Document summary">
              {summary}
            </aside>
          )}

          {sections.length === 0 ? (
            <div className="legal-doc__empty" role="status">
              <p>This legal document is currently unavailable.</p>
            </div>
          ) : visibleSections.length === 0 ? (
            <div className="legal-doc__empty" role="status">
              <p>No sections match &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                className="legal-doc__clear"
                onClick={() => setQuery("")}
              >
                Show all sections
              </button>
            </div>
          ) : (
            <div className="legal-doc__sections">
              {visibleSections.map((section, idx) => {
                const displayNumber =
                  sections.findIndex((s) => s.id === section.id) + 1 || idx + 1;
                const paragraphs = Array.isArray(section.content)
                  ? section.content
                  : section.content
                    ? [section.content]
                    : [];

                return (
                  <section
                    key={section.id}
                    id={`legal-section-${section.id}`}
                    className="legal-doc__section"
                  >
                    <div className="legal-doc__section-head">
                      <span className="legal-doc__num">
                        {String(displayNumber).padStart(2, "0")}
                      </span>
                      <div>
                        <h2 className="legal-doc__section-title">
                          {section.title}
                        </h2>
                        {section.subtitle && (
                          <div className="legal-doc__brand-sub">
                            {section.subtitle}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="legal-doc__body">
                      {paragraphs.map((text, pIdx) => (
                        <p key={pIdx}>{text}</p>
                      ))}

                      {section.list && section.list.length > 0 && (
                        <ul>
                          {section.list.map((item, lIdx) => (
                            <li key={lIdx}>{item}</li>
                          ))}
                        </ul>
                      )}

                      {section.extra}
                    </div>
                  </section>
                );
              })}
            </div>
          )}

          <footer className="legal-doc__footer">
            {footerNote && <div>{footerNote}</div>}
            {footerContactHref && footerContactText && (
              <div>
                {footerContactLabel ? `${footerContactLabel} ` : ""}
                <a
                  href={footerContactHref}
                  target={footerContactHref.startsWith("http") ? "_blank" : undefined}
                  rel={footerContactHref.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {footerContactText}
                </a>
              </div>
            )}
            <div>{copyrightText}</div>
          </footer>
        </main>
      </div>
    </div>
  );
}
