import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { build } from "vite";
import react from "@vitejs/plugin-react-swc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrOutDir = path.join(rootDir, "dist-ssr");
const templatePath = path.join(distDir, "index.html");

const PRERENDER_ROUTES = [
  "/",
  "/brand-information",
  "/softwares",
  "/softwares/oblique-ai",
  "/softwares/coevas-terminal",
  "/softwares/makaut-grade-pro",
  "/softwares/travel-expense-manager",
  "/softwares/newsletter",
  "/softwares/gdrive-web-extension",
  "/software-solutions",
  "/founder",
  "/support",
  "/frequently-asked-questions",
  "/certificate-verification",
  "/terms",
  "/privacy-policy",
  "/coevas-terms",
  "/license",
];

function stripTag(html, regex) {
  return html.replace(regex, "");
}

function applyHelmetToTemplate(template, routePath, result) {
  let output = template;

  if (routePath !== "/") {
    // Strip homepage-only BreadcrumbList from index.html template BEFORE injecting route HTML
    output = output.replace(
      /<script type="application\/ld\+json">\s*\{\s*"@context":\s*"https:\/\/schema\.org",\s*"@type":\s*"BreadcrumbList",[\s\S]*?<\/script>\s*/gi,
      ""
    );
  }

  output = output.replace(
    '<div id="root"></div>',
    `<div id="root">${result.html}</div>`
  );

  if (routePath !== "/") {
    if (result.title && /<title\b[^>]*>/i.test(result.title)) {
      output = output.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, result.title);
    }

    if (result.link && /rel="canonical"/.test(result.link)) {
      output = stripTag(output, /<link\s+rel="canonical"[^>]*>\s*/gi);
    }

    if (result.meta) {
      if (/name="description"/.test(result.meta)) {
        output = stripTag(output, /<meta\s+name="description"[\s\S]*?\/>\s*/gi);
      }
      if (/property="og:title"/.test(result.meta)) {
        output = stripTag(output, /<meta\s+property="og:title"[^>]*>\s*/gi);
      }
      if (/property="og:description"/.test(result.meta)) {
        output = stripTag(output, /<meta\s+property="og:description"[\s\S]*?\/>\s*/gi);
      }
      if (/property="og:url"/.test(result.meta)) {
        output = stripTag(output, /<meta\s+property="og:url"[^>]*>\s*/gi);
      }
      if (/name="twitter:title"/.test(result.meta)) {
        output = stripTag(output, /<meta\s+name="twitter:title"[^>]*>\s*/gi);
      }
      if (/name="twitter:description"/.test(result.meta)) {
        output = stripTag(output, /<meta\s+name="twitter:description"[\s\S]*?\/>\s*/gi);
      }
      if (/name="robots"/.test(result.meta)) {
        output = stripTag(output, /<meta\s+name="robots"[^>]*>\s*/gi);
      }
    }

    const headExtras = [result.meta, result.link, result.script]
      .filter(Boolean)
      .join("\n  ");
    if (headExtras) {
      output = output.replace("</head>", `  ${headExtras}\n</head>`);
    }
  }

  return output;
}

async function run() {
  if (!fs.existsSync(templatePath)) {
    throw new Error("dist/index.html not found. Run vite build first.");
  }

  const template = fs.readFileSync(templatePath, "utf8");

  await build({
    root: rootDir,
    configFile: false,
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(rootDir, "src"),
      },
    },
    logLevel: "error",
    build: {
      ssr: "src/entry-prerender.tsx",
      outDir: "dist-ssr",
      emptyOutDir: true,
    },
  });

  try {
    const ssrEntryUrl = pathToFileURL(
      path.join(ssrOutDir, "entry-prerender.js")
    ).href;
    const { renderRoute } = await import(ssrEntryUrl);

    for (const routePath of PRERENDER_ROUTES) {
      const result = renderRoute(routePath);
      const html = applyHelmetToTemplate(template, routePath, result);

      const targetFile =
        routePath === "/"
          ? templatePath
          : path.join(distDir, routePath.replace(/^\/+/, ""), "index.html");

      fs.mkdirSync(path.dirname(targetFile), { recursive: true });
      fs.writeFileSync(targetFile, html, "utf8");
      console.log(
        `Pre-rendered ${routePath} -> ${path.relative(distDir, targetFile)}`
      );
    }
  } finally {
    fs.rmSync(ssrOutDir, { recursive: true, force: true });
  }
}

run().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
