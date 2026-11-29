import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import "../components/styles/Openroot SystemsSystems.css";
import {
  BUSINESS_LEGAL_NAME,
  PRODUCT_BRAND_ID,
  PRODUCT_BRAND_NAME,
  PRODUCT_ID,
  PRODUCT_WEBSITE_URL,
  PARENT_BUSINESS_ID,
  UDYAM_REGISTRATION_NUMBER,
} from "../config/brandConfig";

const SITE_URL = PRODUCT_WEBSITE_URL;

type Product = {
  name: string;
  desc: string;
  url: string;
  external: boolean;
  category: string;
};

const PRODUCTS: Product[] = [
  {
    name: "Nior AI by Openroot Systems",
    desc: "Independent financial AI product for calculations, investment insights and smart decision support.",
    url: "https://openroot-time-ai-module.web.app/",
    external: true,
    category: "AI Chatbot",
  },
  {
    name: "Openroot Training",
    desc: "Online learning platform for prompt engineering, finance literacy and career development.",
    url: "/softwares/openroot-training",
    external: false,
    category: "Training Platform",
  },
  {
    name: "MAKAUT Grade Calculator",
    desc: "Free SGPA, CGPA, DGPA and YGPA to percentage calculator for MAKAUT students.",
    url: "/softwares/makaut-grade-pro",
    external: false,
    category: "Student Utility",
  },
  {
    name: "Travel Expense Manager",
    desc: "Split and track group travel expenses. Calculate balances automatically during trips.",
    url: "/softwares/travel-expense-manager",
    external: false,
    category: "Expense Management",
  },
  {
    name: "Coevas Terminal",
    desc: "Download videos and audio from YouTube, Instagram, Facebook and Threads.",
    url: "/softwares/coevas-terminal",
    external: false,
    category: "Media Utility",
  },
  {
    name: "Openroot G Drive Automation System",
    desc: "Independent Openroot Systems Chrome extension for Google Drive file organization and renaming.",
    url: "https://chromewebstore.google.com/detail/openroot-gdrive-automatio/pndbnlfhpjinfneglecnpgijhcaffdng",
    external: true,
    category: "Chrome Extension",
  },
  {
    name: "NewsLetter",
    desc: "Curated government job updates, PSU recruitments and career resources for India.",
    url: "/softwares/newsletter",
    external: false,
    category: "Job Portal",
  },
];

const SOCIAL_LINKS = [
  { label: "GitHub", url: "https://github.com/COMEONSOM" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/comeonsom/" },
  { label: "X", url: "https://x.com/comeonsomx" },
  { label: "Facebook", url: "https://www.facebook.com/OpenrootSystems" },
  { label: "YouTube", url: "https://www.youtube.com/@openrootSystemssystems" },
];

const SERVICES = [
  "Custom Software Development (React, Node.js, Windows apps)",
  "Business Automation & Workflow Solutions",
  "Government Department Software",
  "MSME Digital Solutions",
  "Enterprise Web Applications",
  "Chrome Browser Extensions",
];

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${SITE_URL}/openroot-systems#aboutpage`,
  url: `${SITE_URL}/openroot-systems`,
  name: "Openroot Systems by Openroot Systems — Business Information",
  description:
    "Openroot Systems is an independent digital product brand owned and operated by Openroot Systems, an MSME-registered business.",
  mainEntity: { "@id": PARENT_BUSINESS_ID },
  about: [{ "@id": PRODUCT_BRAND_ID }, { "@id": PRODUCT_ID }],
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Openroot Systems – Official Information",
        item: `${SITE_URL}/openroot-systems`,
      },
    ],
  },
};

const heroChips = [
  "Openroot Systems — MSME Registered",
  UDYAM_REGISTRATION_NUMBER,
  "Official Domain: openrootsystems.in",
  "West Bengal, India",
];

const heroFacts: Array<[string, string]> = [
  ["Registered Business", BUSINESS_LEGAL_NAME],
  ["Product Brand", PRODUCT_BRAND_NAME],
  ["Official Domain", "openrootsystems.in"],
  ["Founder", "Somnath Banerjee"],
  ["Region", "West Bengal, India"],
];

const registrationRows = [
  ["Registered Entity", BUSINESS_LEGAL_NAME],
  ["Product Brand", PRODUCT_BRAND_NAME],
  ["Ownership", "Openroot Systems is owned and operated by Openroot Systems"],
  ["UDYAM Registration Number", UDYAM_REGISTRATION_NUMBER],
  ["Registration Type", "MSME – Micro, Small and Medium Enterprise"],
  ["Registered Under", "Government of India"],
  ["State", "West Bengal, India"],
  ["Founder", "Somnath Banerjee"],
  ["Official Website", "https://openrootsystems.in"],
  ["Contact Email", "connect.openroot@gmail.com"],
] as const;

const EXPLORE_LINKS = [
  { to: "/", label: "Homepage" },
  { to: "/softwares", label: "All Products" },
  { to: "/software-solutions", label: "Software Services" },
  { to: "/founder", label: "Founder" },
];

function ProductCell({ product }: { product: Product }) {
  const body = (
    <>
      <span className="os-product-head">
        <h3 className="os-product-name">{product.name}</h3>
        <span className="os-arrow" aria-hidden="true">
          {product.external ? "↗" : "→"}
        </span>
      </span>
      <span className="os-tag">{product.category}</span>
      <p className="os-product-desc">{product.desc}</p>
    </>
  );

  return (
    <article className="os-product">
      {product.external ? (
        <a
          href={product.url}
          target="_blank"
          rel="noopener noreferrer"
          className="os-cell"
          aria-label={`${product.name} opens in a new tab`}
        >
          {body}
        </a>
      ) : (
        <Link to={product.url} className="os-cell">
          {body}
        </Link>
      )}
    </article>
  );
}

export default function Openroot SystemsSystems() {
  return (
    <>
      <Helmet>
        <title>Openroot Systems by Openroot Systems | Business Information</title>
        <meta
          name="description"
          content="Openroot Systems is an independent digital product brand owned and operated by Openroot Systems, an MSME-registered business in West Bengal. Official product website: openrootsystems.in."
        />
        <link rel="canonical" href={`${SITE_URL}/openroot-systems`} />
        <meta name="robots" content="index, follow" />
        <meta
          property="og:title"
          content="Openroot Systems by Openroot Systems — Business Information"
        />
        <meta
          property="og:description"
          content="Openroot Systems is an independent product brand of Openroot Systems, an MSME-registered business providing digital products and services."
        />
        <meta property="og:url" content={`${SITE_URL}/openroot-systems`} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Openroot Systems" />
        <meta property="og:locale" content="en_IN" />
        <script type="application/ld+json">{JSON.stringify(SCHEMA)}</script>
      </Helmet>

      <main className="os-page">
        <div className="os-shell">
          {/* HERO + SNAPSHOT */}
          <div className="os-top">
            <section className="os-card os-card--top" aria-labelledby="os-title">
              <h1 id="os-title" className="os-h1">
                Openroot Systems
              </h1>

              <p className="os-lead">
                Openroot Systems is the MSME-registered business behind
                Openroot Systems. Openroot Systems is its independent digital product brand,
                built for software, learning, automation, and productivity.
              </p>

              <ul className="os-chips">
                {heroChips.map((chip) => (
                  <li key={chip} className="os-chip">
                    {chip}
                  </li>
                ))}
              </ul>

              <div className="os-facts">
                {heroFacts.map(([label, value]) => (
                  <div key={label} className="os-fact">
                    <span className="os-label">{label}</span>
                    <span className="os-value">{value}</span>
                  </div>
                ))}
              </div>
            </section>

            <aside className="os-card os-card--top" aria-label="Company snapshot">
              <span className="os-label">Company Snapshot</span>
              <p className="os-snapshot-name">Openroot Systems</p>

              <dl className="os-rows">
                <div className="os-row">
                  <dt>Product Brand</dt>
                  <dd>Openroot Systems</dd>
                </div>
                <div className="os-row">
                  <dt>Founder</dt>
                  <dd>
                    <Link to="/founder" className="os-link">
                      Somnath Banerjee
                    </Link>
                  </dd>
                </div>
                <div className="os-row">
                  <dt>Website</dt>
                  <dd>
                    <a href="https://openrootsystems.in" className="os-link">
                      openrootsystems.in
                    </a>
                  </dd>
                </div>
                <div className="os-row">
                  <dt>Email</dt>
                  <dd>connect.openroot@gmail.com</dd>
                </div>
                <div className="os-row">
                  <dt>Registry</dt>
                  <dd>{UDYAM_REGISTRATION_NUMBER}</dd>
                </div>
              </dl>

              <p className="os-note">
                Openroot Systems is the product brand of Openroot Systems. Its
                official product website is openrootsystems.in.
              </p>
            </aside>
          </div>

          {/* REGISTRATION */}
          <section className="os-card" aria-labelledby="registration-heading">
            <h2 id="registration-heading" className="os-h2">
              Official Registration Details
            </h2>

            <p className="os-text">
              These details identify Openroot Systems as the registered
              business and Openroot Systems as its product brand.
            </p>

            <table className="os-table">
              <tbody>
                {registrationRows.map(([label, value]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td>
                      {label === "Official Website" ? (
                        <a
                          href="https://openrootsystems.in"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="os-link"
                        >
                          https://openrootsystems.in
                        </a>
                      ) : label === "Founder" ? (
                        <Link to="/founder" className="os-link">
                          {value}
                        </Link>
                      ) : (
                        value
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* ABOUT */}
          <section className="os-card" aria-labelledby="about-heading">
            <h2 id="about-heading" className="os-h2">
              About Openroot Systems
            </h2>

            <div className="os-prose">
              <p>
                Openroot Systems is an independent digital product brand owned and
                operated by Openroot Systems, an MSME-registered business.
                Openroot Systems develops and operates Openroot Systems for software,
                learning, and productivity services.
              </p>
              <p>
                Openroot Systems sits at the intersection of custom software
                development, artificial intelligence, and education technology.
                From business automation to free student tools, the goal is to
                deliver practical digital value without unnecessary complexity.
              </p>
              <p>
                Everything is delivered through the official website{" "}
                <a href="https://openrootsystems.in" className="os-link">
                  openrootsystems.in
                </a>
                .
              </p>
            </div>
          </section>

          {/* PRODUCTS */}
          <section className="os-card" aria-labelledby="products-heading">
            <h2 id="products-heading" className="os-h2">
              Official Products &amp; Tools
            </h2>

            <p className="os-text">
              A curated set of software products, learning platforms, and free
              utilities published by Openroot Systems.
            </p>

            <div className="os-cells os-cells--products">
              {PRODUCTS.map((product) => (
                <ProductCell key={product.name} product={product} />
              ))}
            </div>

            <p className="os-more">
              All products are organized under the official software hub:{" "}
              <Link to="/softwares" className="os-link">
                openrootsystems.in/softwares
              </Link>
            </p>
          </section>

          {/* SERVICES */}
          <section className="os-card" aria-labelledby="services-heading">
            <h2 id="services-heading" className="os-h2">
              Software Development Services
            </h2>

            <p className="os-text">
              For businesses and organizations, Openroot Systems offers
              practical software services designed for real-world use.
            </p>

            <div className="os-services">
              {SERVICES.map((service) => (
                <div key={service} className="os-service">
                  <span className="os-service-mark" aria-hidden="true" />
                  <span>{service}</span>
                </div>
              ))}
            </div>

            <p className="os-more">
              <Link to="/software-solutions" className="os-link">
                View Software Solutions →
              </Link>
            </p>
          </section>

          {/* NOTICE */}
          <section className="os-card os-notice" aria-labelledby="notice-heading">
            <h2 id="notice-heading" className="os-h2">
              Official Domain Notice
            </h2>

            <div className="os-prose">
              <p>
                The only official website of Openroot Systems is{" "}
                <a href="https://openrootsystems.in" className="os-link">
                  https://openrootsystems.in
                </a>
                . Other websites, apps, or social accounts are not affiliated
                with Openroot Systems unless linked from this domain.
              </p>
              <p>
                Verify the URL before sharing information. Openroot Systems' UDYAM
                Registration Number <strong>{UDYAM_REGISTRATION_NUMBER}</strong>{" "}
                is the registration reference for the parent business, not a
                separate MSME registration for Openroot Systems.
              </p>
            </div>
          </section>

          {/* SOCIAL */}
          <section className="os-card" aria-labelledby="social-heading">
            <h2 id="social-heading" className="os-h2">
              Official Social Presence
            </h2>

            <p className="os-text">
              These are the official external profiles associated with the
              Openroot Systems brand.
            </p>

            <div className="os-cells os-cells--social">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="os-cell os-cell--row"
                >
                  <span>{item.label}</span>
                  <span className="os-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* EXPLORE */}
          <footer className="os-card">
            <p className="os-strong">Explore Openroot Systems</p>

            <nav className="os-nav" aria-label="Explore Openroot Systems">
              {EXPLORE_LINKS.map((link) => (
                <Link key={link.to} to={link.to} className="os-btn">
                  {link.label}
                </Link>
              ))}
            </nav>
          </footer>
        </div>
      </main>
    </>
  );
}
