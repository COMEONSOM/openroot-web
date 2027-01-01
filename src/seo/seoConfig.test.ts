import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";

const rootDir = path.resolve(__dirname, "../..");

describe("SEO & Domain Identity Configuration", () => {
  it("index.html includes Google & Bing verification and valid JSON-LD entity links", () => {
    const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");

    expect(html).toContain(
      '<meta name="google-site-verification" content="G02L1o1BcNY24cem-oNE2K64O5wCSv8h4" />'
    );
    expect(html).toContain(
      '<meta name="msvalidate.01" content="92984597EF06556838FDC5474C85CC14" />'
    );

    const ldBlocks = Array.from(
      html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)
    ).map((m) => JSON.parse(m[1]));

    expect(ldBlocks.length).toBeGreaterThanOrEqual(3);

    const graphBlock = ldBlocks.find((b) => Array.isArray(b["@graph"]));
    const org = graphBlock["@graph"].find((n: { "@type": string }) => n["@type"] === "Organization");
    expect(org.url).toBe("https://openrootsystems.in/");
    expect(org.brand["@id"]).toBe("https://openrootsystems.in/softwares/oblique-ai#brand");

    const website = ldBlocks.find((b) => b["@type"] === "WebSite");
    expect(website.about["@id"]).toBe("https://openrootsystems.in/softwares/oblique-ai#brand");
  });

  it("robots.txt points to openrootsystems.in sitemap and allows public routes", () => {
    const robots = fs.readFileSync(path.join(rootDir, "public/robots.txt"), "utf8");
    expect(robots).toContain("Sitemap: https://openrootsystems.in/sitemap.xml");
    expect(robots).toContain("Allow: /");
    expect(robots).not.toContain("Disallow: /support");
    expect(robots).not.toContain("Disallow: /frequently-asked-questions");
    expect(robots).not.toContain("Disallow: /login");
  });

  it(".well-known manifests use openrootsystems.in without obsolete domains", () => {
    const aiCatalog = fs.readFileSync(
      path.join(rootDir, "public/.well-known/ai-catalog.json"),
      "utf8"
    );
    const securityTxt = fs.readFileSync(
      path.join(rootDir, "public/.well-known/security.txt"),
      "utf8"
    );

    expect(aiCatalog).toContain("https://openrootsystems.in");
    expect(aiCatalog).not.toContain("flamepost.in");
    expect(securityTxt).toContain("https://openrootsystems.in/.well-known/security.txt");
    expect(securityTxt).not.toContain("flamepost.in");
  });

  it("generate-sitemap.js excludes private/redirecting routes and includes key public routes", () => {
    const script = fs.readFileSync(
      path.join(rootDir, "scripts/generate-sitemap.js"),
      "utf8"
    );
    expect(script).toContain('path: "/support"');
    expect(script).toContain('path: "/frequently-asked-questions"');
    expect(script).not.toContain('path: "/login"');
    expect(script).not.toContain('path: "/softwares/openroot-training"');
  });
});
