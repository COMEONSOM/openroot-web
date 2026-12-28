import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FAQ_CATEGORIES,
  TOTAL_FAQ_COUNT,
  type FaqCategory,
} from "../data/faqData";
import "./styles/FaqPage.css";

export default function FaqPage() {
  const location = useLocation();
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(() => {
    const hash = location.hash.replace(/^#/, "");
    return FAQ_CATEGORIES.some((cat) => cat.id === hash) ? hash : null;
  });
  const [query, setQuery] = useState("");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);

  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Sync URL hash changes (e.g. Back/Forward between category anchors)
  useEffect(() => {
    const hash = location.hash.replace(/^#/, "");
    if (!hash) {
      setActiveCategoryId(null);
      return;
    }
    if (FAQ_CATEGORIES.some((cat) => cat.id === hash)) {
      setActiveCategoryId(hash);
    }
  }, [location.hash]);

  // Lock background scroll and manage Escape + focus when mobile drawer is open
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

  const selectCategory = (categoryId: string | null) => {
    setActiveCategoryId(categoryId);
    setDrawerOpen(false);

    if (typeof window !== "undefined") {
      const nextUrl = categoryId
        ? `${window.location.pathname}#${categoryId}`
        : window.location.pathname;
      window.history.replaceState(window.history.state, "", nextUrl);
    }

    if (categoryId === null) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    requestAnimationFrame(() => {
      const el = document.getElementById(`faq-category-${categoryId}`);
      if (el && typeof el.scrollIntoView === "function") {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  const toggleItem = (itemId: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo<FaqCategory[]>(() => {
    const base = activeCategoryId
      ? FAQ_CATEGORIES.filter((cat) => cat.id === activeCategoryId)
      : FAQ_CATEGORIES;

    if (!normalizedQuery) return base;

    return base
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) =>
            item.question.toLowerCase().includes(normalizedQuery) ||
            item.answer.some((p) => p.toLowerCase().includes(normalizedQuery)) ||
            cat.title.toLowerCase().includes(normalizedQuery)
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [activeCategoryId, normalizedQuery]);

  const visibleCount = useMemo(
    () => filteredCategories.reduce((sum, cat) => sum + cat.items.length, 0),
    [filteredCategories]
  );

  const activeCategoryTitle =
    FAQ_CATEGORIES.find((cat) => cat.id === activeCategoryId)?.title ??
    "All Categories";

  const renderCategoryNav = () => (
    <>
      <p className="legal-doc__toc-title">Categories</p>
      <nav className="legal-doc__toc-list" aria-label="FAQ category links">
        <button
          type="button"
          className={`legal-doc__toc-btn${activeCategoryId === null ? " is-active" : ""}`}
          aria-current={activeCategoryId === null ? "true" : undefined}
          onClick={() => selectCategory(null)}
        >
          All Categories ({TOTAL_FAQ_COUNT})
        </button>

        {FAQ_CATEGORIES.map((category, idx) => (
          <button
            key={category.id}
            type="button"
            className={`legal-doc__toc-btn${activeCategoryId === category.id ? " is-active" : ""}`}
            aria-current={activeCategoryId === category.id ? "true" : undefined}
            onClick={() => selectCategory(category.id)}
          >
            {String(idx + 1).padStart(2, "0")}. {category.title} ({category.items.length})
          </button>
        ))}
      </nav>

      <div className="faq-page__sidebar-help">
        <p className="faq-page__sidebar-help-text">
          Need direct assistance?
        </p>
        <a
          href="mailto:connect.openroot@gmail.com"
          className="faq-page__sidebar-help-link"
        >
          connect.openroot@gmail.com
        </a>
      </div>
    </>
  );

  return (
    <div className="legal-doc faq-page">
      {/* Mobile hamburger navigation bar */}
      <div className="legal-doc__mobile-bar">
        <button
          ref={mobileTriggerRef}
          type="button"
          className="legal-doc__mobile-trigger"
          aria-expanded={drawerOpen}
          aria-controls="faq-category-drawer"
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
          Categories
        </button>
        <span className="legal-doc__mobile-count">
          {activeCategoryTitle} · {visibleCount}
        </span>
      </div>

      {/* Mobile category drawer */}
      {drawerOpen && (
        <div
          className="legal-doc__drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <div
            id="faq-category-drawer"
            className="legal-doc__drawer"
            role="dialog"
            aria-modal="true"
            aria-label="FAQ categories navigation"
          >
            <div className="legal-doc__drawer-head">
              <strong>FAQ Categories</strong>
              <button
                ref={drawerCloseRef}
                type="button"
                className="legal-doc__drawer-close"
                onClick={closeDrawer}
                aria-label="Close category navigation"
              >
                ×
              </button>
            </div>
            {renderCategoryNav()}
          </div>
        </div>
      )}

      <div className="legal-doc__wrap">
        <aside className="legal-doc__toc" aria-label="FAQ categories">
          {renderCategoryNav()}
        </aside>

        <main id="main-content" className="legal-doc__main">
          <nav className="faq-page__breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Frequently Asked Questions</span>
          </nav>

          <header className="legal-doc__header">
            <div className="legal-doc__brand">
              <Link to="/" className="faq-page__brand-link" aria-label="Openroot Systems Home">
                <img
                  src="/logo.png"
                  alt="Openroot Systems"
                  className="legal-doc__logo"
                  width={36}
                  height={36}
                />
              </Link>
              <div>
                <div className="legal-doc__brand-name">Openroot Systems</div>
                <div className="legal-doc__brand-sub">
                  Knowledge Base · Frequently Asked Questions
                </div>
              </div>
            </div>

            <h1 className="legal-doc__title">Frequently Asked Questions</h1>

            <p className="legal-doc__desc">
              Clear answers about Openroot Systems software, AI applications,
              Openroot Training courses, career resources, legal policies, and
              custom software development.
            </p>

            <div className="legal-doc__badges">
              <span className="legal-doc__badge">
                {FAQ_CATEGORIES.length} Categories
              </span>
              <span className="legal-doc__badge">
                {TOTAL_FAQ_COUNT} Questions
              </span>
              <span className="legal-doc__badge">Updated 2026</span>
            </div>
          </header>

          {/* Search bar */}
          <div className="faq-page__search-bar">
            <label htmlFor="faq-search-input" className="faq-page__sr-only">
              Search frequently asked questions
            </label>
            <div className="faq-page__search-wrap">
              <svg
                className="faq-page__search-icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={searchInputRef}
                id="faq-search-input"
                type="search"
                className="faq-page__search-input"
                placeholder="Search questions, software, courses, or policies..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <button
                  type="button"
                  className="faq-page__search-clear"
                  aria-label="Clear search"
                  onClick={() => {
                    setQuery("");
                    searchInputRef.current?.focus();
                  }}
                >
                  Clear
                </button>
              )}
            </div>

            <div className="faq-page__search-meta" aria-live="polite">
              Showing {visibleCount} of {TOTAL_FAQ_COUNT} questions
              {activeCategoryId ? ` in ${activeCategoryTitle}` : ""}
              {activeCategoryId && (
                <button
                  type="button"
                  className="faq-page__reset-filter"
                  onClick={() => selectCategory(null)}
                >
                  Show all categories
                </button>
              )}
            </div>
          </div>

          {filteredCategories.length === 0 ? (
            <div className="legal-doc__empty" role="status">
              <p>
                No questions matched &ldquo;{query}&rdquo;
                {activeCategoryId ? ` in ${activeCategoryTitle}` : ""}.
              </p>
              <div className="faq-page__empty-actions">
                {query && (
                  <button
                    type="button"
                    className="legal-doc__clear"
                    onClick={() => {
                      setQuery("");
                      searchInputRef.current?.focus();
                    }}
                  >
                    Clear search
                  </button>
                )}
                {activeCategoryId && (
                  <button
                    type="button"
                    className="legal-doc__clear"
                    onClick={() => selectCategory(null)}
                  >
                    Show all categories
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="legal-doc__sections">
              {filteredCategories.map((category) => {
                const catNumber =
                  FAQ_CATEGORIES.findIndex((c) => c.id === category.id) + 1;

                return (
                  <section
                    key={category.id}
                    id={`faq-category-${category.id}`}
                    className="legal-doc__section"
                    aria-labelledby={`faq-cat-heading-${category.id}`}
                  >
                    <div className="legal-doc__section-head">
                      <span className="legal-doc__num">
                        {String(catNumber).padStart(2, "0")}
                      </span>
                      <div>
                        <h2
                          id={`faq-cat-heading-${category.id}`}
                          className="legal-doc__section-title"
                        >
                          {category.title}
                        </h2>
                        <div className="legal-doc__brand-sub">
                          {category.description}
                        </div>
                      </div>
                    </div>

                    <div className="faq-page__accordion-list">
                      {category.items.map((item) => {
                        // Keep all answers rendered in DOM for SEO crawlability;
                        // when searching, auto-expand matching items for immediate visibility.
                        const isExpanded = Boolean(
                          normalizedQuery || openIds[item.id]
                        );
                        const triggerId = `faq-trigger-${item.id}`;
                        const panelId = `faq-panel-${item.id}`;

                        return (
                          <article
                            key={item.id}
                            className={`faq-page__item${isExpanded ? " is-open" : ""}`}
                          >
                            <h3 className="faq-page__question-heading">
                              <button
                                id={triggerId}
                                type="button"
                                className="faq-page__trigger"
                                aria-expanded={isExpanded}
                                aria-controls={panelId}
                                onClick={() => toggleItem(item.id)}
                              >
                                <span className="faq-page__question-text">
                                  {item.question}
                                </span>
                                <span
                                  className="faq-page__indicator"
                                  aria-hidden="true"
                                >
                                  {isExpanded ? "−" : "+"}
                                </span>
                              </button>
                            </h3>

                            <div
                              id={panelId}
                              role="region"
                              aria-labelledby={triggerId}
                              className={`faq-page__answer${isExpanded ? " is-visible" : ""}`}
                              hidden={!isExpanded}
                            >
                              {item.answer.map((paragraph, pIdx) => (
                                <p key={pIdx} className="faq-page__answer-para">
                                  {paragraph}
                                </p>
                              ))}

                              {item.links && item.links.length > 0 && (
                                <div className="faq-page__answer-links">
                                  {item.links.map((link) =>
                                    link.external ? (
                                      <a
                                        key={link.to}
                                        href={link.to}
                                        target={
                                          link.to.startsWith("http")
                                            ? "_blank"
                                            : undefined
                                        }
                                        rel={
                                          link.to.startsWith("http")
                                            ? "noopener noreferrer"
                                            : undefined
                                        }
                                        className="faq-page__answer-link"
                                      >
                                        {link.label} ↗
                                      </a>
                                    ) : (
                                      <Link
                                        key={link.to}
                                        to={link.to}
                                        className="faq-page__answer-link"
                                      >
                                        {link.label} →
                                      </Link>
                                    )
                                  )}
                                </div>
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          )}

          <footer className="legal-doc__footer">
            <div>
              Still have questions? Contact{" "}
              <a href="mailto:connect.openroot@gmail.com">
                connect.openroot@gmail.com
              </a>{" "}
              or{" "}
              <a
                href="https://wa.me/917866049865"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Support
              </a>
              .
            </div>
            <div>
              © {new Date().getFullYear()} Openroot Systems. All rights reserved.
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
