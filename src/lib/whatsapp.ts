import { siteConfig } from "../config/site";

/**
 * WhatsApp click-to-chat helpers.
 *
 * The business number comes from configuration (VITE_WHATSAPP_NUMBER) and is
 * never hardcoded elsewhere. When the number has not been configured yet we
 * never build a broken link: callers receive `null` and should render an
 * honest "not yet configured" state instead.
 */

export interface WhatsAppLink {
  href: string;
  message: string;
  number: string;
}

/** Normalise a configured number to digits only (international format, no +). */
export function normalizeWhatsAppNumber(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  // A valid WhatsApp Business number in international format is 10–15 digits.
  if (digits.length < 10 || digits.length > 15) return null;
  return digits;
}

export function getWhatsAppNumber(): string | null {
  const configured = siteConfig.contact.whatsappNumber;
  if (!configured) return null;
  return normalizeWhatsAppNumber(configured);
}

/** Returns a click-to-chat link, or null when no valid number is configured. */
export function buildWhatsAppLink(message?: string): WhatsAppLink | null {
  const number = getWhatsAppNumber();
  if (!number) return null;
  const text = message ?? siteConfig.whatsappTemplates.general;
  const href = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  return { href, message: text, number };
}

export function buildWhatsAppCategoryLink(categoryName: string): WhatsAppLink | null {
  return buildWhatsAppLink(siteConfig.whatsappTemplates.withCategory(categoryName));
}

export function buildWhatsAppPackageLink(packageName: string): WhatsAppLink | null {
  return buildWhatsAppLink(siteConfig.whatsappTemplates.withPackage(packageName));
}

/** True when WhatsApp has been configured and links can be shown. */
export function isWhatsAppConfigured(): boolean {
  return getWhatsAppNumber() !== null;
}

/** Pretty display format for a configured number (e.g. +91 98765 43210). */
export function formatWhatsAppDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
}
