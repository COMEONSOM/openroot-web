import { SITE_CONFIG } from "./config/siteConfig";
import MaintenancePage from "./pages/MaintenancePage";
import { Helmet } from "react-helmet-async";
import React, {
  Suspense,
  lazy,
  memo,
  useEffect,
  useState,
} from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";
import type { User } from "firebase/auth";

import { migrateBrandStorage } from "./lib/storageMigration";
import { readAdminSession } from "./lib/adminSession";
import RouteErrorBoundary from "./components/RouteErrorBoundary";
import {
  CERTIFICATE_ISSUER_NAME,
  PARENT_BUSINESS_ID,
  PARENT_BUSINESS_NAME,
  PRODUCT_WEBSITE_URL,
} from "./config/brandConfig";
import { ThemeToggle } from "./components/ThemeToggle/ThemeToggle";
import BackToTop from "./context/BackToTop";
import ScrollToTop from "./context/ScrollToTop";

import Header from "./components/Header";
import Navbar from "./components/2Navbar";
import About from "./components/About";
import Footer from "./components/Footer";

import "./App.css";
import OpenrootSystems from "./pages/OpenrootSystems";

// ── Lazy pages ────────────────────────────────────────────────
const UserLoginModal = lazy(() => import("./components/LoginModal"));
const AdminLoginModal = lazy(() => import("./components/AdminLogin"));
const SoftwareHub = lazy(() => import("./pages/SoftwareHub"));
const SoftwarePage = lazy(() => import("./pages/SoftwarePage"));
const SoftwareSolutions = lazy(() => import("./pages/SoftwareSolutions"));
const FounderPortfolio = lazy(() => import("./pages/FounderPortfolio"));
const CertificateVerification = lazy(() => import("./components/CertificateVerification"));
const PrivacyPolicy = lazy(() => import("./pages/Legal/privacy-policy"));
const Terms = lazy(() => import("./pages/Legal/terms"));
const License = lazy(() => import("./pages/Legal/SoftwareLicense-coevas"));
const OpenrootGDriveSupport = lazy(() => import("./pages/SupportPage"));
const FaqPage = lazy(() => import("./pages/FaqPage"));
const NewsLetter = lazy(() => import("./pages/NewsLetter"));
const CoeasTerminal = lazy(() => import("./pages/coevas"));
const CoevasTerms = lazy(() => import("./pages/Legal/coevas-legal-terms"));
const Makaut = lazy(() => import("./pages/makaut"));
const TravelExpenseManager = lazy(() => import("./pages/TravelExpenseManager"));
const OCLayout = lazy(() => import("./pages/openrootTraining/OCLayout"));
const OCHome = lazy(() => import("./pages/openrootTraining/OCHome"));
const CourseDetailsPage = lazy(() => import("./pages/openrootTraining/courses/CourseDetailsPage"));
const CourseEnrollPage = lazy(() => import("./pages/openrootTraining/courses/CourseEnrollPage"));
const CoursePaymentSuccessPage = lazy(() => import("./pages/openrootTraining/courses/CoursePaymentSuccessPage"));
// Opens the dedicated page of a banner (prompt-engineering, the-right-choice, ...)
const BannerPageRouter = lazy(() => import("./pages/openrootTraining/Bannerpagerouter"));
const GDrive = lazy(() => import("./pages/GDrive"));

// ── SEO constants ──────────────────────────────────────────────
const SITE_URL = PRODUCT_WEBSITE_URL;
const SITE_NAME = PARENT_BUSINESS_NAME;
const ORG_ID = PARENT_BUSINESS_ID;

// ── Shared layout shells ──────────────────────────────────────
const HomeShell: React.FC<{ children: React.ReactNode }> = memo(({ children }) => (
  <>
    <Header />
    <Navbar />
    <main id="main-content">
      {children}
    </main>
    <Footer />
    <BackToTop />
  </>
));
HomeShell.displayName = "HomeShell";

const HeaderShell: React.FC<{ children: React.ReactNode }> = memo(({ children }) => (
  <>
    <Header />
    <main id="main-content">
      {children}
    </main>
  </>
));
HeaderShell.displayName = "HeaderShell";

// ── Loading fallback ──────────────────────────────────────────
const PageLoader = memo(() => (
  <div
    style={{
      minHeight: "60vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "14px",
      opacity: 0.4,
    }}
  >
    Initializing…
  </div>
));
PageLoader.displayName = "PageLoader";

// ── Auth guard ────────────────────────────────────────────────
const RequireAuth: React.FC<{ children: React.ReactNode }> = memo(({ children }) => {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const location = useLocation();

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;

    void Promise.all([import("firebase/auth"), import("./lib/firebase")])
      .then(([{ onAuthStateChanged }, { auth }]) => {
        if (!active) return;
        unsubscribe = onAuthStateChanged(auth, (nextUser) => {
          if (nextUser) {
            sessionStorage.setItem("openrootSystemsUserUID", nextUser.uid);
          } else {
            sessionStorage.removeItem("openrootSystemsUserUID");
          }
          setUser(nextUser);
        });
      })
      .catch(() => {
        if (active) setUser(null);
      });

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const isAdmin = Boolean(readAdminSession());

  if (user === undefined && !isAdmin) return <PageLoader />;
  if (!user && !isAdmin) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <>{children}</>;
});
RequireAuth.displayName = "RequireAuth";

function getSafeReturnPath(state: unknown): string | null {
  if (!state || typeof state !== "object" || !("from" in state)) return null;
  const from = (state as { from?: { pathname?: string; search?: string; hash?: string } }).from;
  if (!from?.pathname) return null;
  if (
    from.pathname === "/login" ||
    from.pathname === "/userlogin" ||
    from.pathname === "/adminlogin"
  ) {
    return null;
  }
  return `${from.pathname}${from.search ?? ""}${from.hash ?? ""}`;
}

// ── Login routes ───────────────────────────────────────────────
const UserLoginRoute = memo(() => {
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = getSafeReturnPath(location.state);

  const handleClose = () => {
    if (returnTo) {
      navigate(returnTo, { replace: true });
      return;
    }
    if (location.key !== "default") {
      navigate(-1);
      return;
    }
    navigate("/", { replace: true });
  };

  const handleLogin = () => {
    if (returnTo) {
      navigate(returnTo, { replace: true });
    }
  };

  const handleLogout = () => {
    navigate("/", { replace: true });
  };

  return (
    <>
      <Helmet>
        <title>{`Sign In | ${SITE_NAME}`}</title>
        <meta
          name="description"
          content="Sign in to your Openroot Systems account to access tools, Openroot Training courses, and career resources."
        />
        <link rel="canonical" href={`${SITE_URL}/login`} />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <Suspense fallback={<PageLoader />}>
        <UserLoginModal
          onClose={handleClose}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />
      </Suspense>
    </>
  );
});
UserLoginRoute.displayName = "UserLoginRoute";

const AdminLoginRoute = memo(() => {
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = getSafeReturnPath(location.state);

  const handleClose = () => {
    if (returnTo) {
      navigate(returnTo, { replace: true });
      return;
    }
    if (location.key !== "default") {
      navigate(-1);
      return;
    }
    navigate("/", { replace: true });
  };

  const handleLogin = () => {
    if (returnTo) {
      navigate(returnTo, { replace: true });
    }
  };

  const handleLogout = () => {
    navigate("/", { replace: true });
  };

  return (
    <HeaderShell>
      <Helmet>
        <title>{`Admin Sign In | ${SITE_NAME}`}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <Suspense fallback={<PageLoader />}>
        <AdminLoginModal
          onClose={handleClose}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />
      </Suspense>
    </HeaderShell>
  );
});
AdminLoginRoute.displayName = "AdminLoginRoute";

// ── 404 ───────────────────────────────────────────────────────
const NotFound = memo(() => (
  <main style={{ padding: "100px", textAlign: "center" }}>
    <Helmet>
      <title>{`404 – Page Not Found | ${SITE_NAME}`}</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <h1>404</h1>
    <p>Page not found</p>
  </main>
));
NotFound.displayName = "NotFound";

const LegacyPathRedirect = memo(({ from, to }: { from: string; to: string }) => {
  const location = useLocation();
  return (
    <Navigate
      to={{
        pathname: `${to}${location.pathname.slice(from.length)}`,
        search: location.search,
        hash: location.hash,
      }}
      replace
    />
  );
});
LegacyPathRedirect.displayName = "LegacyPathRedirect";

// ── App content ────────────────────────────────────────────────
function AppContent() {
  migrateBrandStorage();
  const location = useLocation();
  const isLoginRoute =
    location.pathname === "/login" ||
    location.pathname === "/userlogin" ||
    location.pathname === "/adminlogin";

  return (
    <>
      <ScrollToTop />

      {!isLoginRoute && (
        <ThemeToggle position="bottom-right" offset={24} />
      )}

      <RouteErrorBoundary>
        <Suspense fallback={<PageLoader />}>
          <Routes>
          {/* Legacy redirects */}
          <Route path="/user-login" element={<Navigate to="/login" replace />} />
          <Route path="/userlogin" element={<Navigate to="/login" replace />} />
          <Route path="/admin-login" element={<Navigate to="/adminlogin" replace />} />
          <Route path="/openrootsystems" element={<Navigate to="/brand-information" replace />} />
          <Route path="/about-openroot-systems" element={<Navigate to="/brand-information" replace />} />
          <Route path="/openroot-systems" element={<Navigate to="/brand-information" replace />} />
          <Route path="/openroot-services" element={<Navigate to="/software-solutions" replace />} />
          <Route path="/softwares/nior-ai" element={<Navigate to="/softwares/oblique-ai" replace />} />
          <Route path="/openroot-classes/*" element={<LegacyPathRedirect from="/openroot-classes" to="/openroot-training" />} />
          <Route path="/softwares/openroot-training" element={<Navigate to="/openroot-training" replace />} />
          <Route path="/softwares/openroot-classes" element={<Navigate to="/openroot-training" replace />} />

          {/* Auth */}
          <Route path="/login" element={<UserLoginRoute />} />
          <Route path="/adminlogin" element={<AdminLoginRoute />} />

          {/* ── HOME ─────────────────────────────────────────── */}
          <Route
            path="/"
            element={
              <HomeShell>
                <Helmet>
                  <title>{`${SITE_NAME} | Software, Training & Technology Services`}</title>
                  <meta
                    name="description"
                    content="Openroot Systems is an MSME-registered business offering custom software services, practical AI & finance training, and free digital productivity tools."
                  />
                  <link rel="canonical" href={`${SITE_URL}/`} />
                  <meta name="robots" content="index, follow" />
                  <meta property="og:title" content={`${SITE_NAME} | Software, Training & Technology Services`} />
                  <meta
                    property="og:description"
                    content="Openroot Systems is an MSME-registered business offering custom software services, practical AI & finance training, and free digital productivity tools."
                  />
                  <meta property="og:url" content={`${SITE_URL}/`} />
                </Helmet>
                <About />
              </HomeShell>
            }
          />

          {/* ── CERTIFICATE VERIFICATION ─────────────────────── */}
          <Route
            path="/certificate-verification"
            element={
              <HeaderShell>
                <Helmet>
                  <title>Openroot Systems | Certificate Verification</title>
                  <meta name="description" content={`Check certificate records on the Openroot Systems platform. Official course certificates are issued by ${CERTIFICATE_ISSUER_NAME}.`} />
                  <link rel="canonical" href={`${SITE_URL}/certificate-verification`} />
                  <meta name="robots" content="index, follow" />
                  <meta property="og:title" content="Openroot Systems | Certificate Verification" />
                  <meta name="twitter:title" content="Openroot Systems | Certificate Verification" />
                  <meta property="og:url" content={`${SITE_URL}/certificate-verification`} />
                  <script type="application/ld+json">{JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                      { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
                      { "@type": "ListItem", "position": 2, "name": "Certificate Verification", "item": `${SITE_URL}/certificate-verification` }
                    ]
                  })}</script>
                </Helmet>
                <CertificateVerification />
              </HeaderShell>
            }
          />

          {/* ── SOFTWARE HUB ─────────────────────────────────── */}
          <Route
            path="/softwares"
            element={
              <HeaderShell>
                <SoftwareHub />
              </HeaderShell>
            }
          />

          {/* ── INDIVIDUAL SOFTWARE PAGES ────────────────────── */}
          <Route
            path="/softwares/:slug"
            element={
              <HeaderShell>
                <SoftwarePage />
              </HeaderShell>
            }
          />

          {/* ── SOFTWARE SOLUTIONS (B2B) ──────────────────────── */}
          <Route
            path="/software-solutions"
            element={
              <>
                <Helmet>
                  <title>Openroot Systems | Software Solutions</title>
                  <meta name="description" content="Openroot Services offers professional custom software development, business automation, government software, MSME solutions and web application development services in India." />
                  <link rel="canonical" href={`${SITE_URL}/software-solutions`} />
                  <meta name="robots" content="index, follow" />
                  <meta property="og:title" content="Openroot Systems | Software Solutions" />
                  <meta property="og:url" content={`${SITE_URL}/software-solutions`} />
                  <script type="application/ld+json">{JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                      { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
                      { "@type": "ListItem", "position": 2, "name": "Software Solutions", "item": `${SITE_URL}/software-solutions` }
                    ]
                  })}</script>
                  <script type="application/ld+json">{JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Service",
                    "serviceType": "Custom Software Development",
                    "name": "Openroot Services by Openroot Systems",
                    "url": `${SITE_URL}/software-solutions`,
                    "provider": { "@id": ORG_ID },
                    "areaServed": { "@type": "Country", "name": "India" },
                    "description": "Custom software development, business automation, government software, MSME solutions and React web app development.",
                    "hasOfferCatalog": {
                      "@type": "OfferCatalog",
                      "name": "Software Development Services",
                      "itemListElement": [
                        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom Software Development" } },
                        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Business Automation Solutions" } },
                        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Government Department Software" } },
                        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "MSME Software Solutions" } },
                        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Enterprise Web Applications" } }
                      ]
                    }
                  })}</script>
                </Helmet>
                <SoftwareSolutions />
              </>
            }
          />

          <Route
            path="/founder"
            element={
              <>
                <Helmet>
                  <title>Openroot Systems | Somnath Banerjee</title>

                  <meta
                    name="description"
                    content="Learn about Somnath Banerjee, founder of Openroot Systems, an MSME-registered business."
                  />

                  <link rel="canonical" href={`${SITE_URL}/founder`} />
                  <meta name="robots" content="index, follow" />
                  <meta property="og:title" content="Openroot Systems | Somnath Banerjee" />
                  <script type="application/ld+json">
                    {JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "ProfilePage",
                      name: "Somnath Banerjee – Founder of Openroot Systems",
                      url: `${SITE_URL}/founder`,
                      mainEntity: {
                        "@type": "Person",
                        name: "Somnath Banerjee",
                        jobTitle: "Founder & Lead Developer",
                        worksFor: { "@id": ORG_ID },
                        url: `${SITE_URL}/founder`,
                        sameAs: [
                          "https://github.com/COMEONSOM",
                          "https://www.linkedin.com/in/comeonsom/",
                          "https://x.com/comeonsom_",
                        ],
                      },
                    })}
                  </script>
                </Helmet>
                <FounderPortfolio />
              </>
            }
          />

          {/* ── LEGAL ────────────────────────────────────────── */}
          <Route
            path="/terms"
            element={
              <>
                <Helmet>
                  <title>Openroot Systems | Terms & Conditions</title>
                  <meta name="description" content="Terms and conditions for using Openroot Systems products and services." />
                  <link rel="canonical" href={`${SITE_URL}/terms`} />
                  <meta name="robots" content="index, follow" />
                  <meta property="og:title" content="Openroot Systems | Terms & Conditions" />
                </Helmet>
                <Terms />
              </>
            }
          />
          <Route path="/CoevasTerms" caseSensitive element={<Navigate to="/coevas-terms" replace />} />
          <Route
            path="/coevas-terms"
            element={
              <>
                <Helmet>
                  <title>{`Coevas Terminal Terms of Use | ${SITE_NAME}`}</title>
                  <meta
                    name="description"
                    content="Terms of Use for Coevas Terminal desktop software by Openroot Systems, including acceptable use, intellectual property, and governing law."
                  />
                  <link rel="canonical" href={`${SITE_URL}/coevas-terms`} />
                  <meta name="robots" content="index, follow" />
                </Helmet>
                <CoevasTerms />
              </>
            }
          />
          <Route
            path="/privacy-policy"
            element={
              <>
                <Helmet>
                  <title>{`Privacy Policy – ${SITE_NAME}`}</title>
                  <meta name="description" content="Privacy policy for Openroot Systems. Learn how we collect, use, and protect your information." />
                  <link rel="canonical" href={`${SITE_URL}/privacy-policy`} />
                  <meta name="robots" content="index, follow" />
                </Helmet>
                <PrivacyPolicy />
              </>
            }
          />
          <Route path="/License" caseSensitive element={<Navigate to="/license" replace />} />
          <Route
            path="/license"
            element={
              <>
                <Helmet>
                  <title>{`Coevas Terminal Software License | ${SITE_NAME}`}</title>
                  <meta
                    name="description"
                    content="End-User Software License Agreement for Coevas Terminal by Openroot Systems covering permitted use, restrictions, and liability."
                  />
                  <link rel="canonical" href={`${SITE_URL}/license`} />
                  <meta name="robots" content="index, follow" />
                </Helmet>
                <License />
              </>
            }
          />
          <Route
            path="/support"
            element={
              <>
                <Helmet>
                  <title>{`Customer Support | ${SITE_NAME}`}</title>
                  <meta
                    name="description"
                    content="Official Customer Support for Openroot Systems and Coevas Terminal. Get installation help, troubleshooting guides, FAQs, and verified support contact channels."
                  />
                  <link rel="canonical" href={`${SITE_URL}/support`} />
                  <meta name="robots" content="index, follow" />
                  <meta property="og:type" content="website" />
                  <meta property="og:title" content={`Customer Support | ${SITE_NAME}`} />
                  <meta
                    property="og:description"
                    content="Official Customer Support for Openroot Systems and Coevas Terminal. Get installation help, troubleshooting guides, FAQs, and verified support contact channels."
                  />
                  <meta property="og:url" content={`${SITE_URL}/support`} />
                  <meta name="twitter:title" content={`Customer Support | ${SITE_NAME}`} />
                  <meta
                    name="twitter:description"
                    content="Official Customer Support for Openroot Systems and Coevas Terminal. Get installation help, troubleshooting guides, FAQs, and verified support contact channels."
                  />
                  <script type="application/ld+json">
                    {JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "WebPage",
                      name: `Customer Support | ${SITE_NAME}`,
                      url: `${SITE_URL}/support`,
                      description:
                        "Official Customer Support portal for Openroot Systems applications, including Coevas Terminal and web tools.",
                      isPartOf: { "@id": ORG_ID },
                    })}
                  </script>
                  <script type="application/ld+json">
                    {JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "BreadcrumbList",
                      itemListElement: [
                        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                        { "@type": "ListItem", position: 2, name: "Customer Support", item: `${SITE_URL}/support` },
                      ],
                    })}
                  </script>
                </Helmet>
                <OpenrootGDriveSupport />
              </>
            }
          />

          {/* ── FAQ (STANDALONE) ──────────────────────────────── */}
          <Route path="/faq" element={<Navigate to="/frequently-asked-questions" replace />} />
          <Route path="/faqs" element={<Navigate to="/frequently-asked-questions" replace />} />
          <Route
            path="/frequently-asked-questions"
            element={
              <>
                <Helmet>
                  <title>{`Frequently Asked Questions | ${SITE_NAME}`}</title>
                  <meta
                    name="description"
                    content="Find answers about Openroot Systems software, AI tools, Openroot Training courses, career resources, accounts, legal policies, and custom software solutions."
                  />
                  <link rel="canonical" href={`${SITE_URL}/frequently-asked-questions`} />
                  <meta name="robots" content="index, follow" />
                  <meta property="og:type" content="website" />
                  <meta property="og:title" content={`Frequently Asked Questions | ${SITE_NAME}`} />
                  <meta
                    property="og:description"
                    content="Find answers about Openroot Systems software, AI tools, Openroot Training courses, career resources, accounts, legal policies, and custom software solutions."
                  />
                  <meta property="og:url" content={`${SITE_URL}/frequently-asked-questions`} />
                  <meta name="twitter:title" content={`Frequently Asked Questions | ${SITE_NAME}`} />
                  <meta
                    name="twitter:description"
                    content="Find answers about Openroot Systems software, AI tools, Openroot Training courses, career resources, accounts, legal policies, and custom software solutions."
                  />
                  <script type="application/ld+json">
                    {JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "WebPage",
                      name: `Frequently Asked Questions | ${SITE_NAME}`,
                      url: `${SITE_URL}/frequently-asked-questions`,
                      description:
                        "Answers about Openroot Systems software, Openroot Training courses, career resources, policies, and custom software solutions.",
                      isPartOf: { "@id": ORG_ID },
                    })}
                  </script>
                  <script type="application/ld+json">
                    {JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "BreadcrumbList",
                      itemListElement: [
                        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                        {
                          "@type": "ListItem",
                          position: 2,
                          name: "Frequently Asked Questions",
                          item: `${SITE_URL}/frequently-asked-questions`,
                        },
                      ],
                    })}
                  </script>
                </Helmet>
                <FaqPage />
              </>
            }
          />

          {/* ── ENTITY PAGE ──────────────────────────────────── */}
          <Route path="/brand-information" element={<OpenrootSystems />} />

          {/* ── PROTECTED TOOLS ──────────────────────────────── */}
          <Route
            path="/newsletter"
            element={
              <RequireAuth>
                <Helmet>
                  <title>{`Government Job Updates & Resources Portal – ${SITE_NAME}`}</title>
                  <meta name="description" content="Access curated government job updates, PSU recruitment, state and central government jobs, competitive exam resources and student tools – by Openroot Systems." />
                  <link rel="canonical" href={`${SITE_URL}/newsletter`} />
                  <meta name="robots" content="noindex" />
                </Helmet>
                <NewsLetter />
              </RequireAuth>
            }
          />
          <Route
            path="/coevas-terminal"
            element={
              <RequireAuth>
                <Helmet>
                  <title>{`Coevas Terminal – Download Videos from YouTube, Instagram & More | ${SITE_NAME}`}</title>
                  <meta name="description" content="Download videos and audio from YouTube, Instagram, Facebook and Threads with Coevas Terminal by Openroot Systems." />
                  <link rel="canonical" href={`${SITE_URL}/coevas-terminal`} />
                  <meta name="robots" content="noindex" />
                </Helmet>
                <CoeasTerminal />
              </RequireAuth>
            }
          />
          <Route
            path="/makaut-grade-pro"
            element={
              <RequireAuth>
                <Helmet>
                  <title>{`MAKAUT GPA to Percentage Calculator – Free Tool | ${SITE_NAME}`}</title>
                  <meta name="description" content="Free SGPA, CGPA, DGPA and YGPA to percentage calculator for MAKAUT (Maulana Abul Kalam Azad University of Technology) students in West Bengal." />
                  <link rel="canonical" href={`${SITE_URL}/makaut-grade-pro`} />
                  <meta name="robots" content="noindex" />
                </Helmet>
                <Makaut />
              </RequireAuth>
            }
          />
          <Route
            path="/travel-expense-manager"
            element={
              <RequireAuth>
                <Helmet>
                  <title>{`Travel Expense Manager – Split Group Trip Costs Easily | ${SITE_NAME}`}</title>
                  <meta name="description" content="Free group travel expense splitter by Openroot Systems. Track spending, calculate who owes whom and simplify trip budgeting." />
                  <link rel="canonical" href={`${SITE_URL}/travel-expense-manager`} />
                  <meta name="robots" content="noindex" />
                </Helmet>
                <TravelExpenseManager />
              </RequireAuth>
            }
          />

          {/* ── OPENROOT TRAINING (nested) ─────────────────────────
              /openroot-training         -> OCHome (banner + sections)
              /openroot-training/:slug   -> BannerPageRouter, which opens
                                           the dedicated page of that banner
                                           (see Bannerpagerouter.tsx)
              OCLayout renders no header, just an <Outlet />.
              RequireAuth + default SEO tags apply to both pages;
              each banner page overrides the title/description. */}
          <Route
            path="/openroot-training"
            element={
              <RequireAuth>
                <Helmet>
                  <title>Openroot Training – Learn Prompt Engineering, Finance & Career Skills</title>
                  <meta name="description" content="Join Openroot Training to learn prompt engineering, financial literacy and career development with practical, real-world training by Openroot Systems." />
                  <link rel="canonical" href={`${SITE_URL}/openroot-training`} />
                  <meta name="robots" content="noindex" />
                </Helmet>
                <OCLayout />
              </RequireAuth>
            }
          >
            <Route index element={<OCHome />} />
            <Route path="courses/:courseSlug" element={<Suspense fallback={<PageLoader />}><CourseDetailsPage /></Suspense>} />
            <Route path="courses/:courseSlug/enroll" element={<Suspense fallback={<PageLoader />}><CourseEnrollPage /></Suspense>} />
            <Route path="courses/:courseSlug/payment-success" element={<Suspense fallback={<PageLoader />}><CoursePaymentSuccessPage /></Suspense>} />
            <Route path=":slug" element={<BannerPageRouter />} />
          </Route>

          <Route
            path="/gdrive-web-extension"
            element={
              <RequireAuth>
                <Helmet>
                  <title>Openroot G Drive Automation System – Chrome Extension Guide</title>
                  <meta name="description" content="Learn how to install and use the Openroot G Drive Automation System Chrome extension for bulk Google Drive file renaming and productivity automation." />
                  <link rel="canonical" href={`${SITE_URL}/gdrive-web-extension`} />
                  <meta name="robots" content="noindex" />
                </Helmet>
                <GDrive />
              </RequireAuth>
            }
          />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      </RouteErrorBoundary>
    </>
  );
}

export default function App() {
  const isDevelopment =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";

  if (
    SITE_CONFIG.maintenance &&
    !isDevelopment
  ) {
    return <MaintenancePage />;
  }

  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
