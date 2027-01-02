import React from "react";
import { renderToString } from "react-dom/server";
import { Helmet, HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { StaticRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { softwareList } from "./data/softwareList";
import {
  CERTIFICATE_ISSUER_NAME,
  PARENT_BUSINESS_ID,
  PARENT_BUSINESS_NAME,
  PRODUCT_WEBSITE_URL,
} from "./config/brandConfig";

import Header from "./components/Header";
import Navbar from "./components/2Navbar";
import About from "./components/About";
import Footer from "./components/Footer";
import OpenrootSystems from "./pages/OpenrootSystems";
import SoftwareHub from "./pages/SoftwareHub";
import SoftwarePage from "./pages/SoftwarePage";
import SoftwareSolutions from "./pages/SoftwareSolutions";
import FounderPortfolio from "./pages/FounderPortfolio";
import SupportPage from "./pages/SupportPage";
import FaqPage from "./pages/FaqPage";
import CertificateVerification from "./components/CertificateVerification";
import Terms from "./pages/Legal/terms";
import PrivacyPolicy from "./pages/Legal/privacy-policy";
import CoevasTerms from "./pages/Legal/coevas-legal-terms";
import License from "./pages/Legal/SoftwareLicense-coevas";

const SITE_URL = PRODUCT_WEBSITE_URL;
const SITE_NAME = PARENT_BUSINESS_NAME;
const ORG_ID = PARENT_BUSINESS_ID;

const HomeShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <Header />
    <Navbar />
    <main id="main-content">{children}</main>
    <Footer />
  </>
);

const HeaderShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <Header />
    <main id="main-content">{children}</main>
  </>
);

export interface PrerenderResult {
  html: string;
  title: string;
  meta: string;
  link: string;
  script: string;
}

export function renderRoute(url: string): PrerenderResult {
  const helmetContext: { helmet?: HelmetServerState } = {};

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <ThemeProvider>
        <StaticRouter location={url}>
          <Routes>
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
                    <meta
                      property="og:title"
                      content={`${SITE_NAME} | Software, Training & Technology Services`}
                    />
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
            <Route path="/brand-information" element={<OpenrootSystems />} />
            <Route
              path="/softwares"
              element={
                <HeaderShell>
                  <SoftwareHub />
                </HeaderShell>
              }
            />
            <Route
              path="/softwares/:slug"
              element={
                <HeaderShell>
                  <SoftwarePage />
                </HeaderShell>
              }
            />
            <Route
              path="/software-solutions"
              element={
                <>
                  <Helmet>
                    <title>Openroot Systems | Software Solutions</title>
                    <meta
                      name="description"
                      content="Openroot Services offers professional custom software development, business automation, government software, MSME solutions and web application development services in India."
                    />
                    <link rel="canonical" href={`${SITE_URL}/software-solutions`} />
                    <meta name="robots" content="index, follow" />
                    <meta property="og:title" content="Openroot Systems | Software Solutions" />
                    <meta property="og:url" content={`${SITE_URL}/software-solutions`} />
                    <script type="application/ld+json">
                      {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",
                        itemListElement: [
                          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                          {
                            "@type": "ListItem",
                            position: 2,
                            name: "Software Solutions",
                            item: `${SITE_URL}/software-solutions`,
                          },
                        ],
                      })}
                    </script>
                    <script type="application/ld+json">
                      {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Service",
                        serviceType: "Custom Software Development",
                        name: "Openroot Services by Openroot Systems",
                        url: `${SITE_URL}/software-solutions`,
                        provider: { "@id": ORG_ID },
                        areaServed: { "@type": "Country", "name": "India" },
                        description:
                          "Custom software development, business automation, government software, MSME solutions and React web app development.",
                      })}
                    </script>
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
                        },
                      })}
                    </script>
                  </Helmet>
                  <FounderPortfolio />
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
                    <script type="application/ld+json">
                      {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "WebPage",
                        name: `Customer Support | ${SITE_NAME}`,
                        url: `${SITE_URL}/support`,
                        isPartOf: { "@id": ORG_ID },
                      })}
                    </script>
                  </Helmet>
                  <SupportPage />
                </>
              }
            />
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
                    <link
                      rel="canonical"
                      href={`${SITE_URL}/frequently-asked-questions`}
                    />
                    <meta name="robots" content="index, follow" />
                    <meta property="og:type" content="website" />
                    <meta
                      property="og:title"
                      content={`Frequently Asked Questions | ${SITE_NAME}`}
                    />
                    <meta
                      property="og:description"
                      content="Find answers about Openroot Systems software, AI tools, Openroot Training courses, career resources, accounts, legal policies, and custom software solutions."
                    />
                    <meta
                      property="og:url"
                      content={`${SITE_URL}/frequently-asked-questions`}
                    />
                    <script type="application/ld+json">
                      {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "WebPage",
                        name: `Frequently Asked Questions | ${SITE_NAME}`,
                        url: `${SITE_URL}/frequently-asked-questions`,
                        isPartOf: { "@id": ORG_ID },
                      })}
                    </script>
                  </Helmet>
                  <FaqPage />
                </>
              }
            />
            <Route
              path="/certificate-verification"
              element={
                <HeaderShell>
                  <Helmet>
                    <title>Openroot Systems | Certificate Verification</title>
                    <meta
                      name="description"
                      content={`Check certificate records on the Openroot Systems platform. Official course certificates are issued by ${CERTIFICATE_ISSUER_NAME}.`}
                    />
                    <link
                      rel="canonical"
                      href={`${SITE_URL}/certificate-verification`}
                    />
                    <meta name="robots" content="index, follow" />
                    <meta
                      property="og:title"
                      content="Openroot Systems | Certificate Verification"
                    />
                    <meta
                      property="og:url"
                      content={`${SITE_URL}/certificate-verification`}
                    />
                  </Helmet>
                  <CertificateVerification />
                </HeaderShell>
              }
            />
            <Route
              path="/terms"
              element={
                <>
                  <Helmet>
                    <title>Openroot Systems | Terms &amp; Conditions</title>
                    <meta
                      name="description"
                      content="Terms and conditions for using Openroot Systems products and services."
                    />
                    <link rel="canonical" href={`${SITE_URL}/terms`} />
                    <meta name="robots" content="index, follow" />
                  </Helmet>
                  <Terms />
                </>
              }
            />
            <Route
              path="/privacy-policy"
              element={
                <>
                  <Helmet>
                    <title>{`Privacy Policy – ${SITE_NAME}`}</title>
                    <meta
                      name="description"
                      content="Privacy policy for Openroot Systems. Learn how we collect, use, and protect your information."
                    />
                    <link rel="canonical" href={`${SITE_URL}/privacy-policy`} />
                    <meta name="robots" content="index, follow" />
                  </Helmet>
                  <PrivacyPolicy />
                </>
              }
            />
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
          </Routes>
        </StaticRouter>
      </ThemeProvider>
    </HelmetProvider>
  );

  const helmet = helmetContext.helmet;
  const fallback = getRouteFallbackMeta(url);
  const helmetTitle = helmet?.title?.toString() ?? "";
  const helmetMeta = helmet?.meta?.toString() ?? "";
  const helmetLink = helmet?.link?.toString() ?? "";

  return {
    html,
    title: /<title[^>]*>[^<]+<\/title>/i.test(helmetTitle)
      ? helmetTitle
      : `<title>${fallback.title}</title>`,
    meta: helmetMeta || fallback.meta,
    link: /rel="canonical"/i.test(helmetLink)
      ? helmetLink
      : `<link rel="canonical" href="${fallback.canonical}" />`,
    script: helmet?.script?.toString() ?? "",
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getRouteFallbackMeta(url: string): {
  title: string;
  canonical: string;
  meta: string;
} {
  const canonical = url === "/" ? `${SITE_URL}/` : `${SITE_URL}${url}`;
  let title = `${SITE_NAME} | Software, Training & Technology Services`;
  let description =
    "Openroot Systems is an MSME-registered business offering custom software services, practical AI & finance training, and free digital productivity tools.";

  if (url === "/brand-information") {
    title = "Openroot Systems | Brand Information";
    description =
      "Openroot Systems is an MSME-registered business in West Bengal, operating Openroot Training, Openroot Services and independent products.";
  } else if (url === "/softwares") {
    title = "Openroot Systems | Softwares";
    description =
      "Explore free digital tools, AI assistants, academic calculators, and productivity software by Openroot Systems.";
  } else if (url.startsWith("/softwares/")) {
    const slug = url.replace("/softwares/", "");
    const tool = softwareList.find((item) => item.slug === slug);
    if (tool) {
      title = tool.seoTitle || `${tool.name} | ${SITE_NAME}`;
      description = tool.seoDescription || tool.description;
    }
  } else if (url === "/software-solutions") {
    title = "Openroot Systems | Software Solutions";
    description =
      "Openroot Services offers professional custom software development, business automation, government software, MSME solutions and web application development services in India.";
  } else if (url === "/founder") {
    title = "Openroot Systems | Somnath Banerjee";
    description =
      "Learn about Somnath Banerjee, founder of Openroot Systems, an MSME-registered business.";
  } else if (url === "/support") {
    title = `Customer Support | ${SITE_NAME}`;
    description =
      "Official Customer Support for Openroot Systems and Coevas Terminal. Get installation help, troubleshooting guides, FAQs, and verified support contact channels.";
  } else if (url === "/frequently-asked-questions") {
    title = `Frequently Asked Questions | ${SITE_NAME}`;
    description =
      "Find answers about Openroot Systems software, AI tools, Openroot Training courses, career resources, accounts, legal policies, and custom software solutions.";
  } else if (url === "/certificate-verification") {
    title = "Openroot Systems | Certificate Verification";
    description = `Check certificate records on the Openroot Systems platform. Official course certificates are issued by ${CERTIFICATE_ISSUER_NAME}.`;
  } else if (url === "/terms") {
    title = "Openroot Systems | Terms & Conditions";
    description =
      "Terms and conditions for using Openroot Systems products and services.";
  } else if (url === "/privacy-policy") {
    title = `Privacy Policy – ${SITE_NAME}`;
    description =
      "Privacy policy for Openroot Systems. Learn how we collect, use, and protect your information.";
  } else if (url === "/coevas-terms") {
    title = `Coevas Terminal Terms of Use | ${SITE_NAME}`;
    description =
      "Terms of Use for Coevas Terminal desktop software by Openroot Systems, including acceptable use, intellectual property, and governing law.";
  } else if (url === "/license") {
    title = `Coevas Terminal Software License | ${SITE_NAME}`;
    description =
      "End-User Software License Agreement for Coevas Terminal by Openroot Systems covering permitted use, restrictions, and liability.";
  }

  const t = escapeHtmlAttr(title);
  const d = escapeHtmlAttr(description);
  const c = escapeHtmlAttr(canonical);

  return {
    title: t,
    canonical: c,
    meta: [
      `<meta name="description" content="${d}" />`,
      `<meta name="robots" content="index, follow" />`,
      `<meta property="og:title" content="${t}" />`,
      `<meta property="og:description" content="${d}" />`,
      `<meta property="og:url" content="${c}" />`,
      `<meta name="twitter:title" content="${t}" />`,
      `<meta name="twitter:description" content="${d}" />`,
    ].join("\n  "),
  };
}
