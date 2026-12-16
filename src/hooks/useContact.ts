/**
 * Contact-detail helpers.
 *
 * Phone numbers are formatted for display here; email/phone links are only
 * rendered by pages once the corresponding config value is present (see
 * `siteConfig.contact`), so no broken `mailto:` / `tel:` links are ever shown.
 */

/** Formats a configured phone number for display. */
export function formatPhoneDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return raw;
}
