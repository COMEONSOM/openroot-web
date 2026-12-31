import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SUPPORT_CONFIG, buildSupportMailto } from "../config/supportConfig";
import {
  fetchLatestCoevasRelease,
  type LatestCoevasRelease,
} from "../lib/coevasReleases";
import "./styles/SupportPage.css";

interface SupportFaq {
  id: string;
  category: string;
  question: string;
  answer: string;
}

interface TroubleshootingItem {
  id: string;
  problem: string;
  cause: string;
  resolution: string;
  includeWhenContacting: string;
}

const SUPPORT_FAQS: SupportFaq[] = [
  {
    id: "install-coevas",
    category: "Coevas Terminal (Windows)",
    question: "How do I install Coevas Terminal on Windows?",
    answer:
      "Download the latest Windows installer (.exe) from GitHub Releases (or install directly from Microsoft Store once published), then run the installer and follow the on-screen setup prompts.",
  },
  {
    id: "supported-platforms",
    category: "Coevas Terminal (Windows)",
    question: "Which operating systems and media platforms are supported?",
    answer:
      "Coevas Terminal is an Electron-based desktop application built for Windows. It uses the Coevas Panel processing system to support media downloading from platforms including YouTube, Instagram, Facebook, and Threads.",
  },
  {
    id: "updates-versions",
    category: "Updates & Versions",
    question: "How do updates and previous versions work?",
    answer:
      "New builds are published through structured GitHub Releases. The Support portal and software details pages dynamically retrieve the latest release metadata, while previous releases remain accessible on GitHub for compatibility.",
  },
  {
    id: "uninstall-reinstall",
    category: "Installation & Setup",
    question: "How do I uninstall or reinstall the application?",
    answer:
      "Open Windows Settings → Apps → Installed apps, locate Coevas Terminal (Media Downloader), and choose Uninstall. To reinstall, download the latest installer from Microsoft Store (when available) or GitHub Releases.",
  },
  {
    id: "account-signin",
    category: "Accounts & Web Tools",
    question: "Which Openroot Systems tools require signing in?",
    answer:
      "Public pages—including Customer Support, Software Hub overviews, Certificate Verification, FAQ, and Legal Policies—require no login. Interactive web portals such as Openroot Training, NewsLetter, MAKAUT Grade Pro, and Travel Expense Manager require signing in via /login.",
  },
  {
    id: "data-privacy",
    category: "Privacy & Licensing",
    question: "How does Openroot Systems handle user data and software licensing?",
    answer:
      "Usage of Openroot Systems websites and Coevas Terminal is governed by our Privacy Policy, Terms & Conditions, and Coevas Software License linked in the footer. We never ask for or store your third-party platform passwords.",
  },
];

const TROUBLESHOOTING_ITEMS: TroubleshootingItem[] = [
  {
    id: "smartscreen-warning",
    problem: "Windows SmartScreen or security prompt appears when running the installer",
    cause:
      "Newly published Windows desktop executables downloaded directly from the web may trigger a SmartScreen check until reputation builds or when installed outside the Microsoft Store.",
    resolution:
      "Verify that you downloaded the installer directly from github.com/COMEONSOM/openroot-web/releases or the Microsoft Store listing when published, and confirm the file extension is .exe.",
    includeWhenContacting: "Installer filename, release version, and Windows version.",
  },
  {
    id: "download-fails",
    problem: "A video or audio download fails or does not start in Coevas Terminal",
    cause:
      "The source URL may be private, region-restricted, invalid, or temporary network/platform changes may require an updated build.",
    resolution:
      "Confirm the URL is publicly accessible in a browser, check your internet connection, and ensure you are running the latest Coevas Terminal release.",
    includeWhenContacting:
      "Coevas Terminal version, Windows OS version, and the exact error message shown (do not include private account credentials).",
  },
  {
    id: "release-list-unavailable",
    problem: "Latest release information fails to load on the website",
    cause:
      "GitHub API rate limits, temporary network blocking, or offline connectivity can prevent the release metadata request from completing.",
    resolution:
      "Refresh the page after a moment, or visit the official GitHub Releases page directly to view and download the latest Windows installer.",
    includeWhenContacting: "Browser name/version and any visible HTTP status message.",
  },
  {
    id: "login-popup-blocked",
    problem: "Sign-in fails or popup is blocked on /login",
    cause:
      "Browser popup blockers or restricted in-app WebViews (such as Instagram, Facebook, or WhatsApp in-app browsers) can block OAuth sign-in popups.",
    resolution:
      "Open openrootsystems.in/login in a standard browser such as Chrome, Edge, or Safari and allow sign-in popups for the site.",
    includeWhenContacting: "Browser name, device type, and the message shown on screen.",
  },
];

const OTHER_PRODUCTS = [
  {
    name: "Oblique AI",
    platform: "Web Application (Independent)",
    description:
      "Financial AI assistant with specialized Midas, Trade, Wealth, and Debt Decoder engines.",
    to: "/softwares/oblique-ai",
  },
  {
    name: "Travel Expense Manager",
    platform: "Web Application",
    description:
      "Group trip expense tracker with automated balance calculations and PDF export.",
    to: "/softwares/travel-expense-manager",
  },
  {
    name: "MAKAUT Grade Pro",
    platform: "Web Application",
    description:
      "SGPA, YGPA, DGPA, and CGPA to percentage calculator for MAKAUT students.",
    to: "/softwares/makaut-grade-pro",
  },
  {
    name: "Openroot Training",
    platform: "Web Learning Portal",
    description:
      "Practical training in prompt engineering, financial literacy, and digital productivity.",
    to: "/softwares/openroot-training",
  },
];

export default function SupportPage() {
  const [latestRelease, setLatestRelease] = useState<LatestCoevasRelease | null>(
    null
  );
  const [releaseState, setReleaseState] = useState<"loading" | "ready" | "error">(
    "loading"
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(SUPPORT_FAQS[0].id);

  useEffect(() => {
    const controller = new AbortController();

    fetchLatestCoevasRelease(controller.signal)
      .then((release) => {
        setLatestRelease(release);
        setReleaseState("ready");
      })
      .catch((err: unknown) => {
        if ((err as { name?: string })?.name === "AbortError") return;
        setReleaseState("error");
      });

    return () => controller.abort();
  }, []);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const hasMicrosoftStoreUrl = Boolean(SUPPORT_CONFIG.microsoftStoreUrl);

  return (
    <div className="support-page">
      <div className="support-page__wrap">
        {/* 1. HEADER NAVIGATION */}
        <nav className="support-page__topbar" aria-label="Support navigation">
          <Link to="/" className="support-page__brand">
            <img
              src="/logo.png"
              alt={SUPPORT_CONFIG.companyName}
              className="support-page__logo"
              width={32}
              height={32}
            />
            <div>
              <div className="support-page__brand-name">
                {SUPPORT_CONFIG.companyName}
              </div>
              <div className="support-page__brand-sub">
                Official Customer Support Portal
              </div>
            </div>
          </Link>

          <div className="support-page__nav-links">
            <Link to="/" className="support-page__nav-link">
              Home
            </Link>
            <Link to="/softwares" className="support-page__nav-link">
              Softwares
            </Link>
            <Link
              to="/frequently-asked-questions"
              className="support-page__nav-link support-page__nav-link--active"
            >
              All FAQs
            </Link>
          </div>
        </nav>

        <main id="main-content" className="support-page__main">
          {/* 2. HERO SECTION */}
          <header className="support-page__hero">
            <div className="support-page__eyebrow">
              Customer Support · {SUPPORT_CONFIG.udyamNumber}
            </div>
            <h1 className="support-page__title">How Can We Help You?</h1>
            <p className="support-page__intro">
              Welcome to Openroot Systems Support. Find answers, explore
              troubleshooting resources, and get assistance with our products and
              services.
            </p>
            <div className="support-page__hero-actions">
              <a
                href={buildSupportMailto()}
                className="support-page__btn support-page__btn--primary"
              >
                Email Support Team
              </a>
              <a
                href={SUPPORT_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="support-page__btn support-page__btn--secondary"
              >
                WhatsApp Support ↗
              </a>
            </div>
          </header>

          {/* 3. APPLICATION INFORMATION */}
          <section
            id="application-info"
            className="support-page__section"
            aria-labelledby="heading-app-info"
          >
            <div className="support-page__section-head">
              <span className="support-page__num">01</span>
              <div>
                <h2 id="heading-app-info" className="support-page__h2">
                  Application Information
                </h2>
                <p className="support-page__section-sub">
                  Verified desktop and web software published by{" "}
                  {SUPPORT_CONFIG.companyName}.
                </p>
              </div>
            </div>

            <div className="support-page__app-card">
              <div className="support-page__app-header">
                <div>
                  <span className="support-page__tag">
                    Primary Desktop Application
                  </span>
                  <h3 className="support-page__app-name">
                    Coevas Terminal (Media Downloader)
                  </h3>
                </div>
                <div className="support-page__version-pill" aria-live="polite">
                  {releaseState === "loading" && "Checking latest release…"}
                  {releaseState === "ready" && latestRelease && (
                    <>
                      Latest Release: {latestRelease.tagName} ·{" "}
                      {latestRelease.formattedDate}
                    </>
                  )}
                  {releaseState === "error" &&
                    "Release information currently unavailable"}
                </div>
              </div>

              <p className="support-page__app-desc">
                Coevas Terminal is an Electron-based Windows desktop utility
                powered by the Coevas Panel processing system for downloading
                supported online video, audio, and media files from platforms
                including YouTube, Instagram, Facebook, and Threads.
              </p>

              <dl className="support-page__spec-grid">
                <div className="support-page__spec-item">
                  <dt>Publisher</dt>
                  <dd>{SUPPORT_CONFIG.companyName}</dd>
                </div>

                <div className="support-page__spec-item">
                  <dt>Supported Platform</dt>
                  <dd>Windows</dd>
                </div>

                <div className="support-page__spec-item">
                  <dt>Microsoft Store</dt>
                  <dd>
                    {hasMicrosoftStoreUrl ? (
                      <a
                        href={SUPPORT_CONFIG.microsoftStoreUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="support-page__store-btn"
                      >
                        Get it from Microsoft Store ↗
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="support-page__store-btn support-page__store-btn--disabled"
                        disabled
                        aria-disabled="true"
                      >
                        Get it from Microsoft Store
                        <span className="support-page__store-badge">
                          Coming Soon
                        </span>
                      </button>
                    )}
                  </dd>
                </div>

                <div className="support-page__spec-item">
                  <dt>GitHub Releases</dt>
                  <dd>
                    <a
                      href={SUPPORT_CONFIG.releasesRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="support-page__releases-link"
                    >
                      GitHub Releases ↗
                    </a>
                    <span className="support-page__spec-note">
                      Official release history &amp; Windows installers
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            {/* 4. OTHER SUPPORTED OPENROOT SYSTEMS PRODUCTS */}
            <div className="support-page__other-apps">
              <h3 className="support-page__h3">
                Other Supported Openroot Systems Products
              </h3>
              <div className="support-page__mini-grid">
                {OTHER_PRODUCTS.map((product) => (
                  <Link
                    key={product.to}
                    to={product.to}
                    className="support-page__mini-card"
                  >
                    <span className="support-page__mini-platform">
                      {product.platform}
                    </span>
                    <strong className="support-page__mini-title">
                      {product.name}
                    </strong>
                    <span className="support-page__mini-desc">
                      {product.description}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* 5. CONTACT CUSTOMER SUPPORT */}
          <section
            id="contact-support"
            className="support-page__section"
            aria-labelledby="heading-contact"
          >
            <div className="support-page__section-head">
              <span className="support-page__num">02</span>
              <div>
                <h2 id="heading-contact" className="support-page__h2">
                  Contact Customer Support
                </h2>
                <p className="support-page__section-sub">
                  Verified technical support and business communication channels
                  for {SUPPORT_CONFIG.companyName}.
                </p>
              </div>
            </div>

            <div className="support-page__contact-grid">
              <div className="support-page__contact-card">
                <span className="support-page__contact-label">
                  Official Technical Support Email
                </span>
                <a
                  href={`mailto:${SUPPORT_CONFIG.supportEmail}`}
                  className="support-page__contact-value"
                >
                  {SUPPORT_CONFIG.supportEmail}
                </a>
                <p className="support-page__contact-note">
                  For software installation issues, application bugs, technical
                  troubleshooting, licensing questions, Microsoft Store inquiries,
                  and product assistance.
                </p>
              </div>

              <div className="support-page__contact-card">
                <span className="support-page__contact-label">
                  Founder – Business &amp; General Enquiries
                </span>
                <div className="support-page__founder-meta">
                  <strong>{SUPPORT_CONFIG.founderName}</strong>
                  <span>{SUPPORT_CONFIG.founderRole}</span>
                </div>
                <a
                  href={`mailto:${SUPPORT_CONFIG.founderEmail}`}
                  className="support-page__contact-value"
                >
                  {SUPPORT_CONFIG.founderEmail}
                </a>
                <p className="support-page__contact-note">
                  For business enquiries, brand collaborations, partnerships,
                  suggestions, and non-technical communication.
                </p>
              </div>

              <div className="support-page__contact-card">
                <span className="support-page__contact-label">
                  Direct Messaging
                </span>
                <a
                  href={SUPPORT_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="support-page__btn support-page__btn--secondary support-page__whatsapp-btn"
                >
                  WhatsApp Support ↗
                </a>
                <p className="support-page__contact-note">
                  Open an official WhatsApp conversation for quick product help
                  or website assistance.
                </p>
              </div>
            </div>
          </section>

          {/* 6. FREQUENTLY ASKED QUESTIONS */}
          <section
            id="support-faq"
            className="support-page__section"
            aria-labelledby="heading-faq"
          >
            <div className="support-page__section-head">
              <span className="support-page__num">03</span>
              <div>
                <h2 id="heading-faq" className="support-page__h2">
                  Frequently Asked Questions
                </h2>
                <p className="support-page__section-sub">
                  Common questions about installation, updates, accounts, and
                  compatibility. For general company questions, visit the{" "}
                  <Link to="/frequently-asked-questions">
                    full FAQ directory
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="support-page__faq-list">
              {SUPPORT_FAQS.map((item) => {
                const isOpen = openFaqId === item.id;
                const triggerId = `support-faq-trigger-${item.id}`;
                const panelId = `support-faq-panel-${item.id}`;

                return (
                  <article
                    key={item.id}
                    className={`support-page__faq-item${isOpen ? " is-open" : ""}`}
                  >
                    <h3 className="support-page__faq-heading">
                      <button
                        id={triggerId}
                        type="button"
                        className="support-page__faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(item.id)}
                      >
                        <span className="support-page__faq-qwrap">
                          <span className="support-page__faq-cat">
                            {item.category}
                          </span>
                          <span className="support-page__faq-q">
                            {item.question}
                          </span>
                        </span>
                        <span
                          className="support-page__faq-ind"
                          aria-hidden="true"
                        >
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="support-page__faq-answer"
                      hidden={!isOpen}
                    >
                      <p>{item.answer}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 7. TROUBLESHOOTING GUIDE */}
          <section
            id="troubleshooting"
            className="support-page__section"
            aria-labelledby="heading-troubleshooting"
          >
            <div className="support-page__section-head">
              <span className="support-page__num">04</span>
              <div>
                <h2 id="heading-troubleshooting" className="support-page__h2">
                  Troubleshooting Guide
                </h2>
                <p className="support-page__section-sub">
                  Step-by-step resolutions for common installation, download,
                  and sign-in issues.
                </p>
              </div>
            </div>

            <div className="support-page__trouble-list">
              {TROUBLESHOOTING_ITEMS.map((item) => (
                <article key={item.id} className="support-page__trouble-card">
                  <h3 className="support-page__trouble-title">
                    {item.problem}
                  </h3>
                  <dl className="support-page__trouble-dl">
                    <div>
                      <dt>Possible Cause</dt>
                      <dd>{item.cause}</dd>
                    </div>
                    <div>
                      <dt>Recommended Resolution</dt>
                      <dd>{item.resolution}</dd>
                    </div>
                    <div>
                      <dt>Include When Contacting Support</dt>
                      <dd>{item.includeWhenContacting}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </section>

          {/* 8. REPORT A PROBLEM */}
          <section
            id="report-problem"
            className="support-page__section"
            aria-labelledby="heading-report"
          >
            <div className="support-page__section-head">
              <span className="support-page__num">05</span>
              <div>
                <h2 id="heading-report" className="support-page__h2">
                  Report a Problem
                </h2>
                <p className="support-page__section-sub">
                  Help us diagnose issues quickly by including the details below
                  in your support email or message.
                </p>
              </div>
            </div>

            <div className="support-page__report-box">
              <div className="support-page__report-cols">
                <div>
                  <h3 className="support-page__h3">What to Include</h3>
                  <ul className="support-page__checklist">
                    <li>
                      Application name and version (e.g., Coevas Terminal
                      version)
                    </li>
                    <li>
                      Operating system and version (e.g., Windows 11, Windows
                      10)
                    </li>
                    <li>
                      Clear description of what happened vs. what you expected
                    </li>
                    <li>Step-by-step instructions to reproduce the issue</li>
                    <li>Relevant screenshots or exact error messages</li>
                  </ul>
                </div>

                <div className="support-page__security-callout" role="note">
                  <strong>Security Reminder</strong>
                  <p>
                    Never share passwords, API keys, authentication tokens, or
                    private account credentials in support emails, screenshots,
                    or chat messages. Openroot Systems support will never ask
                    for your password.
                  </p>
                  <a
                    href={buildSupportMailto(
                      "Bug Report — Openroot Systems Application"
                    )}
                    className="support-page__btn support-page__btn--primary"
                  >
                    Prepare Bug Report Email
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* 9. FOOTER */}
        <footer className="support-page__footer">
          <div className="support-page__footer-links">
            <Link to="/">Openroot Systems</Link>
            <Link to="/support">Customer Support</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/frequently-asked-questions">FAQs</Link>
            <a href={`mailto:${SUPPORT_CONFIG.supportEmail}`}>
              {SUPPORT_CONFIG.supportEmail}
            </a>
            <a
              href={SUPPORT_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Support ↗
            </a>
          </div>
          <div className="support-page__footer-meta">
            <span>
              © {new Date().getFullYear()} {SUPPORT_CONFIG.companyName}. All
              rights reserved.
            </span>
            <span>
              {SUPPORT_CONFIG.udyamNumber} · {SUPPORT_CONFIG.location}
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
