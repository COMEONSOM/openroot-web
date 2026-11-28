import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useState, useCallback } from "react";
import { softwareList } from "../data/softwareList";
import "../components/styles/software-hub.css";

const PAGE_URL = "https://flamepost.in/softwares";

// ── JSON-LD Schemas ──────────────────────────────────────────────────────────
const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Flamepost Software Hub – Free Tools",
  "url": PAGE_URL,
  "description": "Flamepost products alongside independent Openroot Systems products.",
  "numberOfItems": softwareList.length,
  "itemListElement": softwareList.map((tool, i) => ({
    "@type": "ListItem",
    "position": i + 1,
    "name": tool.name,
    "url": tool.slug === "nior-ai"
      ? tool.url
      : `https://flamepost.in/softwares/${tool.slug}`,
    "description": tool.description,
  })),
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Brand",
  "@id": "https://flamepost.in/#brand",
  "name": "Flamepost",
  "url": "https://flamepost.in",
  "logo": "https://flamepost.in/assets/company-icon.png",
  "sameAs": [],
  "owner": { "@id": "https://flamepost.in/#organization" },
  "description":
    "Flamepost is the independent product brand behind its software and productivity tools.",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home",         "item": "https://flamepost.in" },
    { "@type": "ListItem", "position": 2, "name": "Software Hub", "item": PAGE_URL },
  ],
};

// ── Page ─────────────────────────────────────────────────────────────────────
export default function SoftwareHub() {
  const FEATURED_SLUGS = ["newsletter", "nior-ai", "travel-expense-manager"] as const;
  const featuredTools  = softwareList.filter(t => FEATURED_SLUGS.includes(t.slug as any));

  return (
    <div className="sh-root">
      <Helmet>
        <title>Flamepost Software Hub – Free to use innovative softwares, Job Updates & more</title>
        <meta
          name="description"
          content="Explore Flamepost products alongside independent Openroot Systems products including Nior AI and the Openroot G Drive Automation System."
        />
        <meta
          name="keywords"
          content="Flamepost software, Nior AI by Openroot Systems, Openroot G Drive Automation System, MAKAUT grade calculator, travel expense manager, free productivity tools"
        />
        <link rel="canonical" href={PAGE_URL} />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />

        {/* Open Graph */}
        <meta property="og:type"        content="website" />
        <meta property="og:url"         content={PAGE_URL} />
        <meta property="og:site_name"   content="Flamepost" />
        <meta property="og:locale"      content="en_IN" />
        <meta property="og:title"       content="Flamepost Software Hub – Free AI & Productivity Tools" />
        <meta property="og:description" content="Browse Flamepost products alongside independent Openroot Systems products Nior AI and Openroot G Drive Automation System." />
        <meta property="og:image"       content="https://flamepost.in/assets/company-icon.png" />

        {/* Twitter Card */}
        <meta name="twitter:card"        content="summary_large_image" />
        <meta name="twitter:title"       content="Flamepost Software Hub – Free Tools" />
        <meta name="twitter:description" content="Flamepost products and independent Openroot Systems products for productivity and learning." />
        <meta name="twitter:image"       content="https://flamepost.in/assets/company-icon.png" />

        {/* Structured data */}
        <script type="application/ld+json">{JSON.stringify(itemListSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      {/* ── Breadcrumb ──────────────────────────────────────────────────────── */}
      <nav aria-label="Breadcrumb" className="sh-breadcrumb">
        <ol
          itemScope
          itemType="https://schema.org/BreadcrumbList"
          className="sh-breadcrumb-list"
        >
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <a href="/" itemProp="item"><span itemProp="name">Home</span></a>
            <meta itemProp="position" content="1" />
          </li>
          <li className="sh-breadcrumb-sep" aria-hidden="true">›</li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name">Software Hub</span>
            <meta itemProp="position" content="2" />
            <meta itemProp="item" content={PAGE_URL} />
          </li>
        </ol>
      </nav>

      {/* ── Header ──────────────────────────────────────────────────────────── */}
      <header className="sh-header">
        <h1 className="sh-title">Flamepost<br className="sh-title-break" /> Software Hub</h1>
        <p className="sh-subtitle">
          Flamepost products alongside independent Openroot Systems products,
          including Nior AI and Openroot G Drive Automation System.
        </p>
      </header>

      {/* ── Featured ────────────────────────────────────────────────────────── */}
      <section className="sh-section" aria-labelledby="sh-popular-heading">
        <SectionHeader id="sh-popular-heading" label="Highlighted" title="Popular Free Tools" />
        <div className="sh-grid sh-grid--featured" role="list">
          {featuredTools.map((tool, i) => (
            <SoftwareCard key={tool.slug} tool={tool} featured index={i} />
          ))}
        </div>
      </section>

      {/* ── All Tools ───────────────────────────────────────────────────────── */}
      <section className="sh-section" aria-labelledby="sh-all-heading">
        <SectionHeader id="sh-all-heading" label="Complete Catalog" title="All Free Software" />
        <ol className="sh-grid" style={{ listStyle: "none", padding: 0, margin: 0 }} role="list">
          {softwareList.map((tool, i) => (
            <li
              key={tool.slug}
              itemScope
              itemProp="itemListElement"
              itemType="https://schema.org/ListItem"
              style={{ display: "contents" }}
            >
              <meta itemProp="position" content={String(i + 1)} />
              <SoftwareCard tool={tool} index={i} />
            </li>
          ))}
        </ol>
      </section>

      {/* ── Services CTA ────────────────────────────────────────────────────── */}
      <section className="sh-section sh-section--cta" aria-labelledby="sh-services-heading">
        <SectionHeader id="sh-services-heading" label="Flamepost Services" title="Important Services" />
        <Link
          to="/certificate-verification"
          className="sh-cta-btn ot-focus-brand ot-active-scale"
          aria-label="Verify certificates online – Flamepost"
        >
          Verify Certificates Online
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17L17 7M7 7h10v10"/>
          </svg>
        </Link>
      </section>
    </div>
  );
}

// ── Section Header ────────────────────────────────────────────────────────────
interface SectionHeaderProps { id: string; label: string; title: string; }
function SectionHeader({ id, label, title }: SectionHeaderProps) {
  return (
    <div className="sh-section-head">
      <h2 id={id} className="sh-section-title">{title}</h2>
    </div>
  );
}

// ── Card ──────────────────────────────────────────────────────────────────────
interface CardProps {
  tool: { slug: string; name: string; description: string };
  featured?: boolean;
  index: number;
}

function SoftwareCard({ tool, featured = false, index }: CardProps) {
  const [active, setActive] = useState(false);
  const isOpenrootProduct = tool.slug === "nior-ai" || tool.slug === "gdrive-web-extension";
  const productAttribution = isOpenrootProduct ? "Openroot Systems" : "Flamepost";

  const handleEnter = useCallback(() => setActive(true), []);
  const handleLeave = useCallback(() => setActive(false), []);

  return (
    <article
      className={[
        "sh-card",
        featured  ? "sh-card--featured"  : "",
        active    ? "sh-card--active"    : "",
      ].filter(Boolean).join(" ")}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{ "--sh-delay": `${Math.min(index, 11) * 40}ms` } as React.CSSProperties}
      itemScope
      itemType="https://schema.org/SoftwareApplication"
    >

      <Link
        to={`/softwares/${tool.slug}`}
        className="sh-card-link"
        aria-label={`${tool.name} – product by ${productAttribution}`}
        itemProp="url"
      >
        <span className="sh-card-name" itemProp="name">{tool.name}</span>
        <svg
          className="sh-card-arrow"
          width="12" height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 17L17 7M7 7h10v10"/>
        </svg>
      </Link>

      <p className="sh-card-desc" itemProp="description">{tool.description}</p>
    </article>
  );
}
