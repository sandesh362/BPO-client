/**
 * Central business configuration.
 *
 * Every owner-supplied detail lives here (or can be overridden through the
 * environment variables documented in `.env.example`). Nothing in this file
 * invents contact details, credentials or partnerships — empty values mean
 * "not published yet" and are rendered as honest placeholders across the site.
 */

function readEnv(value: string | undefined): string {
  return (value ?? "").trim();
}

/** Reserved placeholder domain used until VITE_SITE_URL is configured. */
export const FALLBACK_SITE_URL = "https://your-domain.example";

/** Owner-confirmed brand name (from the supplied G&A Manpower Solutions logo). */
export const DEFAULT_BRAND_NAME = "G&A Manpower Solutions";

export const siteConfig = {
  brand: {
    /** Brand name confirmed from the owner-supplied logo — override with VITE_BRAND_NAME if needed. */
    name: readEnv(import.meta.env.VITE_BRAND_NAME) || DEFAULT_BRAND_NAME,
    shortName: readEnv(import.meta.env.VITE_BRAND_NAME) || "G&A Manpower",
    tagline: "BPO job assistance, role matching and interview coordination",
    description:
      "G&A Manpower Solutions helps freshers and experienced candidates explore BPO and customer support roles, review suitable opportunities, and coordinate interviews through clear, paid assistance packages.",
  },
  url: {
    /** Canonical site URL (no trailing slash). Falls back to a reserved .example placeholder. */
    site: (readEnv(import.meta.env.VITE_SITE_URL) || FALLBACK_SITE_URL).replace(/\/+$/, ""),
    isPlaceholder: !readEnv(import.meta.env.VITE_SITE_URL),
  },
  locale: "en_IN",
  currency: "INR",
  serviceArea: "India",
  contact: {
    /** PLACEHOLDER: business email — set VITE_CONTACT_EMAIL once confirmed. */
    email: readEnv(import.meta.env.VITE_CONTACT_EMAIL),
    /** PLACEHOLDER: business phone — set VITE_CONTACT_PHONE once confirmed. */
    phone: readEnv(import.meta.env.VITE_CONTACT_PHONE),
    /** PLACEHOLDER: WhatsApp Business number in international format — set VITE_WHATSAPP_NUMBER. */
    whatsappNumber: readEnv(import.meta.env.VITE_WHATSAPP_NUMBER),
    /** PLACEHOLDER: support hours — set VITE_BUSINESS_HOURS once confirmed. */
    hours: readEnv(import.meta.env.VITE_BUSINESS_HOURS),
    /** PLACEHOLDER: typical response time — set VITE_RESPONSE_TIME once confirmed. */
    responseTime: readEnv(import.meta.env.VITE_RESPONSE_TIME),
  },
  /**
   * Business identity details used on legal pages. Intentionally blank until the
   * owner supplies them — legal pages show "to be confirmed" placeholders.
   */
  legalEntity: {
    legalName: "",
    registeredAddress: "",
    jurisdiction: "",
  },
  /**
   * Prefilled WhatsApp messages. The candidate's personal details are never
   * placed in a URL — only the selected category / package (non-personal).
   */
  whatsappTemplates: {
    general:
      "Hello, I would like to know more about BPO job assistance. Please guide me about the available options.",
    withCategory: (categoryName: string) =>
      `Hello, I would like to know more about BPO job assistance. My preferred role is ${categoryName}. Please guide me about the available options.`,
    withPackage: (packageName: string) =>
      `Hello, I would like to know more about BPO job assistance. I am interested in the ${packageName} package. Please guide me about the next steps.`,
  },
} as const;

export type SiteConfig = typeof siteConfig;
