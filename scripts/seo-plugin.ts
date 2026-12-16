import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { indexablePaths, routeMeta, legalRouteMeta } from "../src/config/routes.ts";

/**
 * Minimal SEO build plugin.
 *
 *  - Replaces %VITE_SITE_URL% placeholders in index.html (canonical, OG tags,
 *    structured data). If VITE_SITE_URL is not set, a reserved `.example`
 *    placeholder is used so no fake domain is ever published as real.
 *  - Emits `sitemap.xml` and `robots.txt` into the production bundle.
 *  - Injects a per-route title/description into the static HTML for the home
 *    page (the SPA updates metadata on navigation).
 */

const FALLBACK_URL = "https://your-domain.example";

function resolveBrandName(): string {
  const fromEnv = (process.env.VITE_BRAND_NAME ?? "").trim();
  if (fromEnv) return fromEnv;
  try {
    const envPath = path.join(process.cwd(), ".env");
    const text = fs.readFileSync(envPath, "utf8");
    const match = text.match(/^VITE_BRAND_NAME=(.*)$/m);
    const fromFile = match?.[1]?.trim().replace(/^["']|["']$/g, "");
    if (fromFile) return fromFile;
  } catch {
    // No .env — fall through.
  }
  return "G&A Manpower Solutions";
}

function resolveSiteUrl(): string {
  const raw = (process.env.VITE_SITE_URL ?? "").trim().replace(/\/+$/, "");
  if (!raw) return FALLBACK_URL;
  try {
    const parsed = new URL(raw);
    return `${parsed.protocol}//${parsed.host}`;
  } catch {
    return FALLBACK_URL;
  }
}

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

/** Escape for use inside a JSON string (JSON-LD block) — keeps & literal. */
function escapeJson(value: string): string {
  return value.replaceAll("\\", "\\\\").replaceAll('"', '\\"');
}

function buildSitemap(siteUrl: string): string {
  const today = new Date().toISOString().slice(0, 10);
  const metaByPath = new Map(
    [...Object.values(routeMeta), ...Object.values(legalRouteMeta)].map((m) => [m.path, m]),
  );
  const urls = indexablePaths
    .map((p) => {
      const meta = metaByPath.get(p);
      const loc = p === "/" ? `${siteUrl}/` : `${siteUrl}${p}`;
      return [
        "  <url>",
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        `    <changefreq>monthly</changefreq>`,
        `    <priority>${(meta?.priority ?? 0.5).toFixed(1)}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
    "",
  ].join("\n");
}

function buildRobots(siteUrl: string): string {
  return [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${siteUrl}/sitemap.xml`,
    "",
  ].join("\n");
}

export function seoPlugin(): Plugin {
  const siteUrl = resolveSiteUrl();

  const brandName = resolveBrandName();

  return {
    name: "bpo-seo",
    transformIndexHtml(html) {
      return html
        .replaceAll("%VITE_SITE_URL%", siteUrl)
        .replaceAll("%VITE_BRAND_NAME_JSON%", escapeJson(brandName))
        .replaceAll("%VITE_BRAND_NAME%", escapeXml(brandName));
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: buildSitemap(siteUrl),
      });
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: buildRobots(siteUrl),
      });
    },
  };
}

// Small utility export so other scripts can reuse site URL resolution.
export function getSiteUrlForScripts(cwd = process.cwd()): string {
  const envPath = path.join(cwd, ".env");
  let fromFile = "";
  try {
    const text = fs.readFileSync(envPath, "utf8");
    const match = text.match(/^VITE_SITE_URL=(.*)$/m);
    if (match?.[1]) fromFile = match[1].trim().replace(/^["']|["']$/g, "");
  } catch {
    // No .env file — fall through to process env.
  }
  const raw = (process.env.VITE_SITE_URL ?? fromFile).trim().replace(/\/+$/, "");
  if (!raw) return FALLBACK_URL;
  try {
    const parsed = new URL(raw);
    return `${parsed.protocol}//${parsed.host}`;
  } catch {
    return FALLBACK_URL;
  }
}
