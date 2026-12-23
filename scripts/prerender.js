import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { SITE } from "../src/data/site.js";

const distDir = path.resolve("dist");
const ssrDir = path.resolve("dist-ssr");
const templatePath = path.join(distDir, "index.html");
const template = fs.readFileSync(templatePath, "utf-8");

const ssrEntryUrl = pathToFileURL(path.join(ssrDir, "entry-server.js")).href;
const { render, PRERENDER_ROUTES } = await import(ssrEntryUrl);

function escapeAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function applyRouteMeta(html, route) {
  const canonicalUrl = `${SITE.url}${route.path === "/" ? "/" : route.path}`;
  const safeTitle = escapeAttr(route.title);
  const safeDesc = escapeAttr(route.description);
  const safeImg = escapeAttr(route.image);

  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${safeDesc}" />`,
    )
    .replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`,
    )
    .replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`,
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:image"[\s\S]*?\/>/,
      `<meta property="og:image" content="${safeImg}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+name="twitter:image"[\s\S]*?\/>/,
      `<meta name="twitter:image" content="${safeImg}" />`,
    );

  const routeJsonLd = route.jsonLd
    ? `<script id="route-json-ld" type="application/ld+json">${JSON.stringify(route.jsonLd)}</script>`
    : "";

  return out.replace("<!--route-head-->", routeJsonLd);
}

for (const route of PRERENDER_ROUTES) {
  const appHtml = render(route.path);
  let pageHtml = template.replace("<!--app-html-->", appHtml);
  pageHtml = applyRouteMeta(pageHtml, route);

  const outputPath =
    route.path === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, route.path.replace(/^\//, ""), "index.html");

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, pageHtml, "utf-8");
  console.log(
    `Pre-rendered: ${route.path} -> ${path.relative(process.cwd(), outputPath)}`,
  );
}

// Clean up temporary SSR bundle before Vercel uploads dist/
fs.rmSync(ssrDir, { recursive: true, force: true });
