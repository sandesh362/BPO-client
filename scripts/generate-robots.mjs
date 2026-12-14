#!/usr/bin/env node
/**
 * Ensures dist/ contains robots.txt and sitemap.xml after `vite build`.
 * (The Vite SEO plugin already emits them; this script verifies they exist and
 * also prints the final public URLs for deployment checklists.)
 */
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve(process.cwd(), "dist");
const fallback = "https://your-domain.example";

function readSiteUrl() {
  const candidates = [".env", ".env.production", ".env.local"];
  for (const file of candidates) {
    try {
      const text = fs.readFileSync(path.resolve(process.cwd(), file), "utf8");
      const match = text.match(/^VITE_SITE_URL=(.*)$/m);
      if (match?.[1]) return match[1].trim().replace(/^["']|["']$/g, "").replace(/\/+$/, "");
    } catch {
      /* ignore */
    }
  }
  return (process.env.VITE_SITE_URL ?? "").trim().replace(/\/+$/, "") || fallback;
}

const site = readSiteUrl();

for (const name of ["robots.txt", "sitemap.xml"]) {
  const file = path.join(dist, name);
  if (!fs.existsSync(file)) {
    console.error(`[seo] missing ${name} in dist/ — the SEO plugin may not have run.`);
    process.exitCode = 1;
  } else {
    console.log(`[seo] ${name} present (${fs.statSync(file).size} bytes) → ${site}`);
  }
}

if (site === fallback) {
  console.warn(
    "[seo] VITE_SITE_URL is not set; canonical/OG URLs use the reserved placeholder domain.\n" +
      "      Set VITE_SITE_URL in .env.production before deploying.",
  );
}
