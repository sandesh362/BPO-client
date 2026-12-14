/**
 * Route registry — single source of truth for paths and page-level SEO metadata.
 * Imported by the router, the SEO plugin (robots.txt + sitemap.xml) and the
 * optional static prerender script.
 */

export interface RouteMeta {
  path: string;
  /** Document title (without brand suffix — the suffix is appended automatically). */
  title: string;
  description: string;
  /** Include in sitemap.xml and allow indexing. */
  indexable: boolean;
  /** Priority hint for sitemap.xml. */
  priority: number;
}

export const routes = {
  home: "/",
  categories: "/job-categories",
  packages: "/packages",
  inquiry: "/inquiry",
  help: "/help-center",
  about: "/about",
  privacy: "/privacy-policy",
  terms: "/terms-and-conditions",
  refund: "/refund-and-cancellation-policy",
} as const;

export type RouteKey = keyof typeof routes;

export const routeMeta: Record<RouteKey, RouteMeta> = {
  home: {
    path: routes.home,
    title: "BPO Job Assistance, Matching & Interview Coordination",
    description:
      "Explore BPO and customer support job categories, see assistance packages starting at ₹15, and receive help with matching and interview coordination. Send a free candidate inquiry.",
    indexable: true,
    priority: 1.0,
  },
  categories: {
    path: routes.categories,
    title: "BPO Job Categories — Customer Support, Voice, Non-Voice & Back-Office Roles",
    description:
      "Explore the BPO job categories we assist with: customer support, voice and non-voice process, domestic and international BPO, telecom support, back-office operations, administration and team leadership roles.",
    indexable: true,
    priority: 0.9,
  },
  packages: {
    path: routes.packages,
    title: "BPO Job Assistance Packages — Basic, Pro & Premium Pricing",
    description:
      "Compare BPO job assistance packages: Basic starting at ₹15, Pro starting at ₹199 and Premium starting at ₹490. See what each package includes, compare features and start an inquiry.",
    indexable: true,
    priority: 0.9,
  },
  inquiry: {
    path: routes.inquiry,
    title: "Candidate Inquiry — Get BPO Job Assistance",
    description:
      "Share your preferred BPO role, location, experience and package. The team reviews your preferences and helps with suitable opportunities and interview coordination where available.",
    indexable: true,
    priority: 0.8,
  },
  help: {
    path: routes.help,
    title: "Help Center & Contact",
    description:
      "Questions about BPO job assistance? Find answers to common questions and see how to reach the team by inquiry form, email, phone or WhatsApp once configured.",
    indexable: true,
    priority: 0.7,
  },
  about: {
    path: routes.about,
    title: "About Us — BPO-Focused Career Assistance",
    description:
      "Learn how our team helps candidates navigate BPO employment opportunities — with honest guidance, role-based matching and interview coordination. Business details pending owner confirmation are marked as placeholders.",
    indexable: true,
    priority: 0.6,
  },
  privacy: {
    path: routes.privacy,
    title: "Privacy Policy (Draft)",
    description:
      "How candidate inquiry information is collected, used and shared. Draft privacy policy template pending business review.",
    indexable: true,
    priority: 0.3,
  },
  terms: {
    path: routes.terms,
    title: "Terms and Conditions (Draft)",
    description:
      "Draft terms and conditions for this website and the BPO job assistance services. Pending business review.",
    indexable: true,
    priority: 0.3,
  },
  refund: {
    path: routes.refund,
    title: "Refund and Cancellation Policy (Draft)",
    description:
      "Draft refund and cancellation policy for the BPO job assistance packages. Pending business review.",
    indexable: true,
    priority: 0.3,
  },
};

export const legalRouteMeta: Record<"privacy" | "terms" | "refund", RouteMeta> = {
  privacy: routeMeta.privacy,
  terms: routeMeta.terms,
  refund: routeMeta.refund,
};

export const allRouteMeta: RouteMeta[] = Object.values(routeMeta);

/** Paths included in sitemap.xml and considered for static prerendering. */
export const indexablePaths: string[] = allRouteMeta
  .filter((route) => route.indexable)
  .map((route) => route.path);
