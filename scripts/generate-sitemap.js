import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SITE_URL = "https://openrootsystems.in";
const today = new Date().toISOString().slice(0, 10);

const ROUTES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/openroot-systems", changefreq: "monthly", priority: "0.9" },
  { path: "/softwares", changefreq: "weekly", priority: "0.9" },
  { path: "/softwares/openroot-training", changefreq: "monthly", priority: "0.85" },
  { path: "/softwares/oblique-ai", changefreq: "monthly", priority: "0.85" },
  { path: "/softwares/makaut-grade-pro", changefreq: "monthly", priority: "0.85" },
  { path: "/softwares/travel-expense-manager", changefreq: "monthly", priority: "0.85" },
  { path: "/softwares/coevas-terminal", changefreq: "monthly", priority: "0.8" },
  { path: "/softwares/newsletter", changefreq: "weekly", priority: "0.85" },
  { path: "/softwares/gdrive-web-extension", changefreq: "monthly", priority: "0.8" },
  { path: "/software-solutions", changefreq: "monthly", priority: "0.75" },
  { path: "/certificate-verification", changefreq: "monthly", priority: "0.7" },
  { path: "/frequently-asked-questions", changefreq: "monthly", priority: "0.8" },
  { path: "/founder", changefreq: "yearly", priority: "0.7" },
  { path: "/support", changefreq: "monthly", priority: "0.8" },
  { path: "/terms", changefreq: "yearly", priority: "0.4" },
  { path: "/privacy-policy", changefreq: "yearly", priority: "0.4" },
  { path: "/coevas-terms", changefreq: "yearly", priority: "0.4" },
  { path: "/license", changefreq: "yearly", priority: "0.4" },
];

const urls = ROUTES.map(
  ({ path: routePath, changefreq, priority }) => `  <url>
    <loc>${SITE_URL}${routePath}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
).join("\n\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
    http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">

${urls}

</urlset>
`;

const outputPath = path.join(__dirname, "../public/sitemap.xml");
fs.writeFileSync(outputPath, xml, "utf8");
console.log(`Generated sitemap.xml with ${ROUTES.length} URLs (lastmod: ${today})`);
