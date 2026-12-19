import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useRef, useCallback, useEffect, memo } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { softwareList } from "../data/softwareList";
import { softwareContent } from "../data/softwareContent";
import { Helmet } from "react-helmet-async";
import { SoftwareContent } from "../types/software";
import { auth } from "../lib/firebase";
import { PARENT_BUSINESS_ID } from "../config/brandConfig";
import { fetchCoevasReleases, type CoevasRelease } from "../lib/coevasReleases";
import "../components/styles/softwarePage.css";

// ── Admin session reader ───────────────────────────────────────
// Mirrors the same helper in App.tsx — no shared module needed,
// both read the same sessionStorage key.
const ADMIN_SESSION_KEY = "openrootSystemsAdmin";

interface AdminSessionData {
  email:    string;
  role:     string;
  verified: boolean;
  username: string;
}

function readAdminSession(): AdminSessionData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminSessionData;
    return parsed?.verified ? parsed : null;
  } catch {
    return null;
  }
}

// ── Internal route map ────────────────────────────────────────
const INTERNAL_ROUTES: Record<string, string> = {
  "newsletter":             "/newsletter",
  "coevas-terminal":        "/coevas-terminal",
  "makaut-grade-pro":       "/makaut-grade-pro",
  "travel-expense-manager": "/travel-expense-manager",
  "openroot-training":       "/openroot-training",
  "gdrive-web-extension":   "/gdrive-web-extension",
};

const TRAVEL_EXPENSE_MANAGER_ANDROID_APK_URL =
  "https://github.com/COMEONSOM/secret-by-openroot-systems/releases/download/v1.0.0/Secret-v1.0.0.apk";
const GDRIVE_EXTENSION_URL =
  "https://chromewebstore.google.com/detail/openroot-gdrive-automatio/pndbnlfhpjinfneglecnpgijhcaffdng";

// ── SEO keyword map ───────────────────────────────────────────
const TOOL_KEYWORDS: Record<string, string> = {
  "newsletter":
    "NewsLetter, job updates, career resources, student resources, MAKAUT resources",
  "coevas-terminal":
    "Coevas terminal, online terminal, web terminal, browser terminal, Openroot Systems Coevas",
  "makaut-grade-pro":
    "MAKAUT grade calculator, MAKAUT percentage calculator, MAKAUT CGPA, West Bengal engineering grade, MAKAUT result calculator",
  "travel-expense-manager":
    "travel expense manager, trip expense tracker, travel budget tool, free expense tracker, Openroot Systems travel",
  "oblique-ai":
    "Oblique AI by Openroot Systems, financial AI assistant, investment insights, AI calculations",
  "gdrive-web-extension":
    "Openroot G Drive Automation System, Openroot Systems Chrome extension, Google Drive file organization",
  "openroot-training":
    "Openroot Training, online training, e-learning India, practical courses, Openroot Systems learning platform",
  "openrootSystems-makaut_grade_and_percentage-calculator":
    "MAKAUT grade calculator, MAKAUT percentage calculator, MAKAUT CGPA calculator, WBUT grade calculator, engineering grade India",
};

const DEFAULT_KEYWORDS = (name: string, description: string) =>
  `${name}, free online tool, Openroot Systems, ${description.split(" ").slice(0, 6).join(" ")}, free software India`;

// ── Media query hook ──────────────────────────────────────────
function useMediaQuery(query: string): boolean {
  const getMatches = () =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia(query).matches
      : false;

  const [matches, setMatches] = useState(getMatches);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;

    const mediaQuery = window.matchMedia(query);
    const handleChange = (event: MediaQueryListEvent) => setMatches(event.matches);
    setMatches(mediaQuery.matches);

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, [query]);

  return matches;
}

/* ── VIDEO PLAYER ── */
interface VideoPlayerProps { src: string; label: string; }

const VideoPlayer = memo(({ src, label }: VideoPlayerProps) => {
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const tryPlay = () => { vid.play().catch(() => setPaused(true)); };
    if (vid.readyState >= 3) tryPlay();
    else vid.addEventListener("canplay", tryPlay, { once: true });
    return () => { vid.removeEventListener("canplay", tryPlay); };
  }, [src]);

  const togglePlay = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) { vid.play().catch(() => {}); setPaused(false); }
    else { vid.pause(); setPaused(true); }
  }, []);

  return (
    <div className="sp-video-wrap">
      <div className="sp-video-frame">
        <div className="sp-video-chrome" aria-hidden="true">
          <span className="sp-video-dot sp-video-dot--red" />
          <span className="sp-video-dot sp-video-dot--yellow" />
          <span className="sp-video-dot sp-video-dot--green" />
        </div>
        <video ref={videoRef} src={src} muted loop playsInline preload="metadata" className="sp-video" aria-label={label} />
        <div className="sp-video-overlay" aria-hidden="true" />
        <button
          className={`sp-video-toggle ot-glass${paused ? " sp-video-toggle--paused" : ""}`}
          onClick={togglePlay}
          aria-label={paused ? "Play video" : "Pause video"}
          type="button"
        >
          {paused ? (
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3" /></svg>
          ) : (
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
          )}
        </button>
      </div>
      <p className="sp-video-caption">See it in action</p>
    </div>
  );
});
VideoPlayer.displayName = "VideoPlayer";

/* ── MAIN PAGE ── */
export default function SoftwarePage() {
  const { slug }  = useParams<{ slug: string }>();
  const navigate  = useNavigate();
  const tool      = softwareList.find((t) => t.slug === slug);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [coevasReleases, setCoevasReleases] = useState<CoevasRelease[]>([]);
  const [coevasReleaseError, setCoevasReleaseError] = useState<string | null>(null);
  const [isLoadingCoevasReleases, setIsLoadingCoevasReleases] = useState(false);

  // Firebase user — undefined while resolving, null when not logged in
  const [user, setUser] = useState<User | null | undefined>(undefined);

  const showDesktopVideo = useMediaQuery("(min-width: 861px)");

  useEffect(() => {
    if (slug !== "coevas-terminal") return;

    const controller = new AbortController();
    setIsLoadingCoevasReleases(true);
    setCoevasReleaseError(null);
    setCoevasReleases([]);

    fetchCoevasReleases(controller.signal)
      .then(setCoevasReleases)
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setCoevasReleaseError("The latest Windows download is unavailable right now.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoadingCoevasReleases(false);
      });

    return () => controller.abort();
  }, [slug]);
  const toggleFAQ = useCallback((i: number) => setActiveIndex((prev) => (prev === i ? null : i)), []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      if (nextUser) {
        sessionStorage.setItem("openrootSystemsUserUID", nextUser.uid);
      } else {
        sessionStorage.removeItem("openrootSystemsUserUID");
      }
      setUser(nextUser);
    });
    return unsubscribe;
  }, []);

  if (!tool) {
    return (
      <div className="sp-not-found">
        <p>Software not found.</p>
        <Link to="/softwares" className="sp-back-link">← Back to Software Hub</Link>
      </div>
    );
  }

  const content: SoftwareContent = softwareContent[slug!] ?? {
    overview: tool.description,
    features: [],
    purpose: "",
  };

  const formatText = (text: string) =>
    text.split("\n\n").map((p, i) => <p key={i} className="sp-para">{p}</p>);

  const isObliqueAi = tool.slug === "oblique-ai";
  const isCoevasTerminal = tool.slug === "coevas-terminal";
  const isGDriveSystem = tool.slug === "gdrive-web-extension";
  const isTravelExpenseManager = tool.slug === "travel-expense-manager";
  const hasDirectDownload = isTravelExpenseManager || isGDriveSystem || isCoevasTerminal;
  const latestCoevasRelease = isCoevasTerminal ? coevasReleases[0] : null;
  const canDownloadLatestCoevas = Boolean(latestCoevasRelease?.downloadLink);
  const isIndependentOpenrootProduct = isObliqueAi || isGDriveSystem;
  const pageUrl  = isObliqueAi ? tool.url : `https://openrootsystems.in/softwares/${tool.slug}`;
  const pageBrand = isObliqueAi
    ? "Oblique AI by Openroot Systems"
    : isGDriveSystem
      ? "Openroot Systems"
      : "Openroot Systems";
  const videoSrc = tool.video;
  const hasVideo = Boolean(videoSrc);
  const keywords = TOOL_KEYWORDS[tool.slug] ?? DEFAULT_KEYWORDS(tool.name, tool.description);

  const pageTitle = tool.seoTitle
    ?? `${tool.name} – Free Online Tool by ${pageBrand}`;
  const pageDesc  = tool.seoDescription
    ?? `${tool.description} Use ${tool.name} for free on ${pageBrand} – no download required.`;

  // ── JSON-LD ──────────────────────────────────────────────────
  const faqs = isObliqueAi ? [
    { q: `What is ${tool.name}?`, a: tool.description },
    { q: "Who operates Oblique AI?", a: "Oblique AI is an independent product by Openroot Systems." },
    { q: "How do I open Oblique AI?", a: "Use Launch Tool to open the official Oblique AI application." },
    { q: "Who can use Oblique AI?", a: "Oblique AI is designed for people seeking financial calculations, insights and decision support." },
  ] : isGDriveSystem ? [
    { q: `What is ${tool.name}?`, a: tool.description },
    { q: "Who operates this extension?", a: "The Openroot G Drive Automation System is an independent Openroot Systems product." },
    { q: "How do I install it?", a: "Use Launch Tool to open the Openroot G Drive Automation System guide." },
    { q: "Where can I get support?", a: "Open the support center for setup, authentication and usage guidance." },
  ] : [
    { q: `What is ${tool.name}?`,    a: tool.description },
    { q: "How do I use it?",         a: "Click the Launch Tool button above. You will need to be logged in to your Openroot Systems account." },
    { q: "Is it free to use?",       a: "Yes. All tools listed on Openroot Systems Software Hub are free to access with a registered account." },
    { q: `Who can use ${tool.name}?`, a: "Anyone with a free Openroot Systems account can access this tool. It is designed for students, professionals, and everyday users." },
  ];

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    url: pageUrl,
    description: pageDesc,
    applicationCategory: "WebApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    creator: { "@id": PARENT_BUSINESS_ID },
    publisher: { "@id": PARENT_BUSINESS_ID },
    ...(content.features.length > 0 && { featureList: content.features.join(", ") }),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const breadcrumbSchema = isObliqueAi ? null : {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home",         item: "https://openrootsystems.in" },
      { "@type": "ListItem", position: 2, name: "Software Hub", item: "https://openrootsystems.in/softwares" },
      { "@type": "ListItem", position: 3, name: tool.name,      item: pageUrl },
    ],
  };

  // ── Launch flow ───────────────────────────────────────────────
  // Access is granted when EITHER:
  //   (a) Firebase has a resolved user        — regular user login
  //   (b) A verified admin session exists     — admin login
  //
  // Admin login does not write to Firebase auth, so checking only
  // `user` would always block admins (the original bug).
  const hasToolAccess = (): boolean => {
    try {
      // Read admin session synchronously — no async needed
      const adminData = readAdminSession();
      const isAdmin   = Boolean(adminData);

      // Firebase still resolving AND no admin present → wait
      if (user === undefined && !isAdmin) {
        alert("Please wait a moment while we finish checking your login status.");
        return false;
      }

      // Neither Firebase user nor admin → prompt login
      if (!user && !isAdmin) {
        alert("Please log in first to access this tool.");
        return false;
      }

      // Internal React Router navigation (most tools)
      return true;
    } catch (err) {
      console.error("Tool access check failed:", err);
      return false;
    }
  };

  const launch = () => {
    try {
      if (!hasToolAccess()) return;

      if (INTERNAL_ROUTES[tool.slug]) {
        navigate(INTERNAL_ROUTES[tool.slug]);
        return;
      }

      const uid = user?.uid ?? "admin";
      const finalURL = new URL(tool.url);
      if (!finalURL.searchParams.has("uid")) {
        finalURL.searchParams.set("uid", uid);
      }
      window.location.href = finalURL.toString();
    } catch (err) {
      console.error("Tool launch failed:", err);
    }
  };

  const openDirectDownload = (url: string, openInNewTab = false) => {
    if (!hasToolAccess()) return;

    if (openInNewTab) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    window.location.assign(url);
  };

  const exploreLinks = [
    { href: "/openroot-training",                 label: "Openroot Training" },
    { href: "/softwares/oblique-ai",             label: "Oblique AI by Openroot Systems" },
    { href: "/softwares/travel-expense-manager", label: "Travel Expense Manager" },
    { href: "/certificate-verification",        label: "Certificate Verification" },
    { href: "/softwares/newsletter",             label: "NewsLetter" },
    { href: "/softwares/makaut-grade-pro",       label: "Makaut Grade Calculator" },
    { href: "/softwares/coevas-terminal",        label: "Coevas Terminal" },
    { href: "/softwares/gdrive-web-extension",   label: "Openroot G Drive Automation System" },
  ];

  return (
    <div className="sp-root">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta name="keywords"    content={keywords} />
        <link rel="canonical"    href={pageUrl} />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta property="og:type"        content="website" />
        <meta property="og:url"         content={pageUrl} />
        <meta property="og:title"       content={`${tool.name} | ${pageBrand}`} />
        <meta property="og:description" content={pageDesc} />
        {!isIndependentOpenrootProduct && <meta property="og:image" content="https://openrootsystems.in/assets/company-icon.png" />}
        <meta property="og:site_name" content={isObliqueAi ? "Oblique AI" : "Openroot Systems"} />
        <meta property="og:locale"      content="en_IN" />
        <meta name="twitter:card"        content="summary_large_image" />
        <meta name="twitter:title"       content={`${tool.name} | ${pageBrand}`} />
        <meta name="twitter:description" content={pageDesc} />
        {!isIndependentOpenrootProduct && <meta name="twitter:image" content="https://openrootsystems.in/assets/company-icon.png" />}
        <script type="application/ld+json">{JSON.stringify(softwareSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        {breadcrumbSchema && <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>}
      </Helmet>

      {/* Breadcrumb */}
      {!isIndependentOpenrootProduct && <nav aria-label="Breadcrumb" className="sp-breadcrumb">
        <ol itemScope itemType="https://schema.org/BreadcrumbList" style={{ display: "flex", gap: "6px", listStyle: "none", padding: 0, margin: 0, fontSize: "0.8rem", opacity: 0.6 }}>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <a href="/" itemProp="item"><span itemProp="name">Home</span></a>
            <meta itemProp="position" content="1" />
          </li>
          <li aria-hidden="true">›</li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <a href="/softwares" itemProp="item"><span itemProp="name">Software Hub</span></a>
            <meta itemProp="position" content="2" />
          </li>
          <li aria-hidden="true">›</li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name">{tool.name}</span>
            <meta itemProp="position" content="3" />
            <meta itemProp="item" content={pageUrl} />
          </li>
        </ol>
      </nav>}

      <header className={`sp-hero${hasVideo ? " sp-hero--split" : ""}`}>
        <div className="sp-hero-glow"     aria-hidden="true" />
        <div className="sp-hero-grid"     aria-hidden="true" />
        <div className="sp-hero-text">
          <h1 className="sp-hero-title">
            <span>{tool.name}</span>
            <span className="sr-only"> – Free Tool by {pageBrand}</span>
          </h1>
          <p className="sp-hero-desc">
            <mark className="sp-hero-mark">{tool.description}</mark>
          </p>
          <div
            className={`sp-hero-actions${hasDirectDownload ? " sp-hero-actions--with-direct-download" : ""}`}
          >
            {isTravelExpenseManager && (
              <button
                className="sp-launch-btn sp-download-btn ot-active-scale ot-focus-brand"
                onClick={() => openDirectDownload(TRAVEL_EXPENSE_MANAGER_ANDROID_APK_URL)}
                type="button"
                aria-label="Download Travel Expense Manager for Android"
              >
                <span className="sp-launch-btn-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3v12" />
                    <path d="m7 10 5 5 5-5" />
                    <path d="M5 21h14" />
                  </svg>
                </span>
                Download for Android
              </button>
            )}
            {isGDriveSystem && (
              <button
                className="sp-launch-btn sp-download-btn ot-active-scale ot-focus-brand"
                onClick={() => openDirectDownload(GDRIVE_EXTENSION_URL, true)}
                type="button"
                aria-label="Open the Openroot G Drive Automation System in the Chrome Web Store"
              >
                <span className="sp-launch-btn-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3v12" />
                    <path d="m7 10 5 5 5-5" />
                    <path d="M5 21h14" />
                  </svg>
                </span>
                Direct Download
              </button>
            )}
            {isCoevasTerminal && (
              <div className="sp-direct-download">
                <button
                  className="sp-launch-btn sp-download-btn ot-active-scale ot-focus-brand"
                  onClick={() => {
                    if (latestCoevasRelease?.downloadLink) {
                      openDirectDownload(latestCoevasRelease.downloadLink);
                    }
                  }}
                  type="button"
                  disabled={isLoadingCoevasReleases || !canDownloadLatestCoevas}
                  aria-label="Download the latest Media Downloader for Windows"
                  aria-describedby={!canDownloadLatestCoevas ? "coevas-download-status" : undefined}
                >
                  <span className="sp-launch-btn-icon" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3v12" />
                      <path d="m7 10 5 5 5-5" />
                      <path d="M5 21h14" />
                    </svg>
                  </span>
                  Download for Windows
                </button>
                {!canDownloadLatestCoevas && (
                  <p id="coevas-download-status" className="sp-download-status" role="status">
                    {isLoadingCoevasReleases
                      ? "Checking the latest Windows release…"
                      : coevasReleaseError ?? "No Windows installer is available for the latest release."}
                  </p>
                )}
              </div>
            )}
            <div className="sp-launch-access">
              <button
                className="sp-launch-btn ot-active-scale ot-focus-brand"
                onClick={launch}
                type="button"
              >
                <span className="sp-launch-btn-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </span>
                Launch Software
              </button>
              <p className="sp-launch-note">Login required · Secure access</p>
            </div>
          </div>
        </div>
        {hasVideo && videoSrc && showDesktopVideo && (
          <div className="sp-hero-video-desktop">
            <VideoPlayer src={videoSrc} label={`${tool.name} demo video`} />
          </div>
        )}
      </header>

      {hasVideo && videoSrc && !showDesktopVideo && (
        <div className="sp-hero-video-mobile">
          <VideoPlayer src={videoSrc} label={`${tool.name} demo video`} />
        </div>
      )}

      <div className="sp-body">
        {content.features.length > 0 && (
          <section className="sp-section" aria-labelledby="section-features">
            <h2 id="section-features" className="sp-section-title">Key Features of {tool.name}</h2>
            <div className="sp-features-grid">
              {content.features.map((f, i) => (
                <div key={i} className="sp-feature-card ot-card-lift ot-card-lift--brand">
                  <span className="sp-feature-check ot-brand-icon" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <p>{f}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {content.purpose && (
          <section className="sp-section" aria-labelledby="section-purpose">
            <h2 id="section-purpose" className="sp-section-title">Why {tool.name} exists?</h2>
            <div className="sp-purpose">{formatText(content.purpose)}</div>
          </section>
        )}

        {/* FAQ */}
        <section className="sp-section" aria-labelledby="section-faq">
          <h2 id="section-faq" className="sp-section-title">{tool.name} FAQs</h2>
          <div className="sp-faq-list" itemScope itemType="https://schema.org/FAQPage">
            {faqs.map((item, index) => (
              <div
                key={index}
                className={`sp-faq-item ot-accent-bar-left ot-accent-bar-left--animate${activeIndex === index ? " sp-faq-item--open ot-accent-bar-left--active" : ""}`}
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                <button
                  className="sp-faq-trigger ot-focus-brand"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={activeIndex === index}
                  type="button"
                >
                  <span className="sp-faq-trigger-left sp-faq-trigger-text" itemProp="name">{item.q}</span>
                  <span className="sp-faq-chevron" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                      <path d="M3 6L8 11L13 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`sp-faq-answer ot-accordion-body${activeIndex === index ? " ot-accordion-body--open" : ""}`}
                  role="region"
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  <div className="sp-faq-answer-inner" itemProp="text"><p>{item.a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="divider" />

        {!isIndependentOpenrootProduct && <section className="sp-explore" aria-label="Explore products by Openroot Systems and Openroot Systems">
          <p className="sp-explore-title">Explore More Products</p>
          <div className="sp-explore-links">
            {exploreLinks.map((link) => (
              <a key={link.href} href={link.href} className="sp-explore-link" rel="noopener">{link.label}</a>
            ))}
          </div>
        </section>}
      </div>
    </div>
  );
}
