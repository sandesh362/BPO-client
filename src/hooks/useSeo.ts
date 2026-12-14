import { useEffect } from "react";
import { applySeo, type PageSeo } from "../lib/seo";

export type { PageSeo };

/**
 * Applies page-level SEO metadata (title, description, canonical, OG, JSON-LD)
 * whenever the given metadata changes.
 */
export function useSeo(seo: PageSeo): void {
  useEffect(() => {
    applySeo(seo);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seo.title, seo.description, seo.path, seo.indexable, seo.jsonLd]);
}
