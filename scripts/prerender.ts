/**
 * Optional static prerender step.
 *
 * Renders each public route with headless Chromium and writes the resulting
 * HTML to `dist/<route>/index.html` so crawlers and link-preview bots see the
 * full page content without executing JavaScript. SPA navigation keeps working
 * after hydration.
 *
 * Usage (after `npm run build`):
 *   npm run build
 *   CHROME_PATH=/path/to/chrome npm run prerender
 *
 * Requirements:
 *   - `puppeteer-core` is installed as a devDependency (no browser download)
 *   - a locally available Chromium/Chrome executable
 *     (auto-detected from common install paths; override with CHROME_PATH)
 *
 * Notes:
 *   - The canonical link, OG tags and title are kept per route.
 *   - If Chrome is not installed, this step is skipped and the SPA still works
 *     (Vercel/Netlify rewrites serve index.html for every route).
 */

import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { indexablePaths } from "../src/config/routes.ts";

const DIST_DIR = path.resolve(process.cwd(), "dist");
const PORT = 4319;
const BASE = `http://127.0.0.1:${PORT}`;

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".woff2": "font/woff2",
};

function findChrome(): string | null {
  const candidates = [
    process.env.CHROME_PATH,
    process.env.PUPPETEER_EXECUTABLE_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  ].filter(Boolean) as string[];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return null;
}

/**
 * Minimal static file server with SPA fallback — avoids depending on a second
 * `vite preview` process (which Vite's command-lock would reject while another
 * preview is already running for the same project).
 */
function startStaticServer(): Promise<http.Server> {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      try {
        const urlPath = decodeURIComponent(new URL(req.url ?? "/", BASE).pathname);
        let filePath = path.join(DIST_DIR, urlPath);
        if (!path.resolve(filePath).startsWith(DIST_DIR)) {
          res.writeHead(403);
          res.end("Forbidden");
          return;
        }
        if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
          filePath = path.join(DIST_DIR, "index.html");
        }
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { "Content-Type": MIME[ext] ?? "application/octet-stream" });
        fs.createReadStream(filePath).pipe(res);
      } catch {
        res.writeHead(500);
        res.end("Error");
      }
    });
    server.once("error", reject);
    server.listen(PORT, "127.0.0.1", () => resolve(server));
  });
}

function setMeta(html: string, attr: "name" | "property", key: string, value: string): string {
  const escaped = value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const re = new RegExp(`(<meta\\s+${attr}="${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"\\s+content=")[^"]*(")`);
  if (re.test(html)) return html.replace(re, (_m, p1: string, p2: string) => `${p1}${escaped}${p2}`);
  // Tag missing — insert one before </head>.
  return html.replace(
    "</head>",
    `    <meta ${attr}="${key}" content="${escaped}" />\n  </head>`,
  );
}

async function main() {
  const chrome = findChrome();
  if (!chrome) {
    console.log(
      "[prerender] No Chrome executable found — skipping prerender (SPA fallback still works).",
    );
    return;
  }
  if (!fs.existsSync(DIST_DIR)) {
    console.error("[prerender] dist/ not found. Run `npm run build` first.");
    process.exitCode = 1;
    return;
  }

  // puppeteer-core is optional here — resolve at runtime so the project
  // type-checks and builds even if it has not been installed.
  type PuppeteerModule = { default: { launch: (opts: Record<string, unknown>) => Promise<any> } };
  let puppeteer: PuppeteerModule;
  try {
    const require = createRequire(import.meta.url);
    puppeteer = require("puppeteer-core") as PuppeteerModule;
  } catch {
    console.log("[prerender] puppeteer-core is not installed — skipping prerender.");
    return;
  }

  const template = fs.readFileSync(path.join(DIST_DIR, "index.html"), "utf8");

  const server = await startStaticServer();
  const browser = await puppeteer.default.launch({
    executablePath: chrome,
    headless: true,
    env: { ...process.env },
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  });

  try {
    for (const route of indexablePaths) {
      const page = await browser.newPage();
      await page.setViewport({ width: 1280, height: 900 });
      await page.goto(`${BASE}${route}`, { waitUntil: "networkidle0", timeout: 30000 });
      // Allow the SPA's metadata effect (useSeo) to run.
      await new Promise((r) => setTimeout(r, 200));

      const data = await page.evaluate(() => {
        const root = document.getElementById("root");
        const meta = (sel: string) => document.querySelector(sel)?.getAttribute("content") ?? "";
        const link = (sel: string) => document.querySelector(sel)?.getAttribute("href") ?? "";
        return {
          body: root?.innerHTML ?? "",
          hasRoot: Boolean(root),
          title: document.title,
          description: meta('meta[name="description"]'),
          canonical: link('link[rel="canonical"]'),
          ogTitle: meta('meta[property="og:title"]'),
          ogDescription: meta('meta[property="og:description"]'),
          ogUrl: meta('meta[property="og:url"]'),
          robots: meta('meta[name="robots"]'),
        };
      });

      if (!data.hasRoot) {
        await page.close();
        continue;
      }

      const escapedTitle = data.title.replace(/&/g, "&amp;").replace(/</g, "&lt;");
      let out = template
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`)
        .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${data.canonical}$2`)
        .replace('<div id="root"></div>', `<div id="root">${data.body}</div>`);
      out = setMeta(out, "name", "description", data.description);
      out = setMeta(out, "name", "robots", data.robots);
      out = setMeta(out, "property", "og:title", data.ogTitle || data.title);
      out = setMeta(out, "property", "og:description", data.ogDescription || data.description);
      out = setMeta(out, "property", "og:url", data.ogUrl);
      out = setMeta(out, "name", "twitter:title", data.ogTitle || data.title);
      out = setMeta(out, "name", "twitter:description", data.ogDescription || data.description);

      const cleanRoute = route === "/" ? "" : route.replace(/^\//, "");
      const targetDir = path.join(DIST_DIR, cleanRoute);
      fs.mkdirSync(targetDir, { recursive: true });
      const targetFile = path.join(targetDir, "index.html");
      fs.writeFileSync(targetFile, out);
      console.log(`[prerender] wrote ${path.relative(process.cwd(), targetFile)}`);
      await page.close();
    }
  } finally {
    await browser.close().catch(() => undefined);
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

main().catch((err) => {
  console.error("[prerender] failed:", err);
  process.exitCode = 1;
});
