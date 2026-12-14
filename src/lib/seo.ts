import { siteConfig, FALLBACK_SITE_URL } from "../config/site";

export interface PageSeo {
  /** Page title without the brand suffix. */
  title: string;
  description: string;
  /** Route path for canonical + og:url (e.g. "/packages"). */
  path: string;
  /** Set false for pages that should not be indexed (e.g. 404). */
  indexable?: boolean;
  /** Optional structured data objects. */
  jsonLd?: Record<string, unknown>[];
}

function upsertHeadElement(
  selector: string,
  create: () => HTMLElement,
  attr: string,
  value: string,
): void {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

export function absoluteUrl(path: string): string {
  const base = siteConfig.url.site || FALLBACK_SITE_URL;
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function formatDocumentTitle(title: string): string {
  const brand = siteConfig.brand.name;
  if (!title || title === brand) return brand;
  if (title.includes(brand)) return title;
  return `${title} | ${brand}`;
}

/**
 * Imperatively apply page metadata (title, description, canonical, robots,
 * Open Graph / Twitter tags and optional JSON-LD). Runs on every navigation
 * via the `useSeo` hook; the static prerender script captures the result.
 */
export function applySeo(seo: PageSeo): void {
  if (typeof document === "undefined") return;

  const fullTitle = formatDocumentTitle(seo.title);
  document.title = fullTitle;

  const robots = seo.indexable === false ? "noindex, nofollow" : "index, follow";
  const canonical = absoluteUrl(seo.path);
  const ogImage = absoluteUrl("/og-image.jpg");

  upsertHeadElement(
    'meta[name="description"]',
    () => {
      const m = document.createElement("meta");
      m.setAttribute("name", "description");
      return m;
    },
    "content",
    seo.description,
  );
  upsertHeadElement(
    'meta[name="robots"]',
    () => {
      const m = document.createElement("meta");
      m.setAttribute("name", "robots");
      return m;
    },
    "content",
    robots,
  );
  upsertHeadElement(
    'link[rel="canonical"]',
    () => {
      const l = document.createElement("link");
      l.setAttribute("rel", "canonical");
      return l;
    },
    "href",
    canonical,
  );

  const social: Array<[string, string, "property" | "name"]> = [
    ["og:title", fullTitle, "property"],
    ["og:description", seo.description, "property"],
    ["og:url", canonical, "property"],
    ["og:image", ogImage, "property"],
    ["og:type", "website", "property"],
    ["og:site_name", siteConfig.brand.name, "property"],
    ["twitter:card", "summary_large_image", "name"],
    ["twitter:title", fullTitle, "name"],
    ["twitter:description", seo.description, "name"],
    ["twitter:image", ogImage, "name"],
  ];
  for (const [key, value, attrName] of social) {
    upsertHeadElement(
      `meta[${attrName}="${key}"]`,
      () => {
        const m = document.createElement("meta");
        m.setAttribute(attrName, key);
        return m;
      },
      "content",
      value,
    );
  }

  // JSON-LD is replaced on every navigation to avoid stale structured data.
  document.head.querySelectorAll('script[data-seo-jsonld="true"]').forEach((n) => n.remove());
  for (const block of seo.jsonLd ?? []) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.seoJsonld = "true";
    script.textContent = JSON.stringify(block).replace(/</g, "\\u003c");
    document.head.appendChild(script);
  }
}
