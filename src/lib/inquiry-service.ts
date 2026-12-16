import { formConfig } from "../config/forms";
import { siteConfig } from "../config/site";
import { getCategoryName, unsureCategoryOption } from "../config/categories";
import { getPackageName } from "../config/packages";
import { experienceOptions } from "../config/inquiry";
import { createReferenceId } from "./utils";
import type { InquiryFormValues } from "./validation";
import { normalizeIndianMobile } from "./validation";

/**
 * Candidate inquiry delivery.
 *
 * All providers are public-site integrations intended for static websites.
 * The request is a POST body (never URL query params), so candidate details are
 * not placed into URLs. Swap providers by changing VITE_FORM_PROVIDER.
 *
 * To migrate to a backend later, set VITE_FORM_PROVIDER=custom and point
 * VITE_FORM_ENDPOINT at your API — the payload already includes a stable JSON
 * shape plus the formatted message text.
 */

export type SubmitErrorCode = "not-configured" | "network" | "provider" | "timeout" | "duplicate";

export interface SubmitResult {
  ok: boolean;
  /** Reference id shown to candidate on success (no personal data). */
  reference: string;
  /** Honest user-facing message. */
  message: string;
  /** Whether retrying the same submission is sensible. */
  retryable: boolean;
  code?: SubmitErrorCode;
}

export const SUCCESS_MESSAGE =
  "Thank you — your inquiry has been sent. Our team will review your details and contact you using the mobile number or email you shared.";

const REQUEST_TIMEOUT_MS = 15_000;

export function resolveCategoryLabel(categoryId: string): string {
  if (categoryId === unsureCategoryOption.id) return unsureCategoryOption.label;
  return getCategoryName(categoryId) ?? categoryId;
}

export function resolveExperienceLabel(value: string): string {
  return experienceOptions.find((o) => o.value === value)?.label ?? value;
}

export function resolvePackageLabel(packageId: string): string {
  return getPackageName(packageId) ?? packageId;
}

export interface BuiltSubmission {
  reference: string;
  /** Formatted plain-text summary used by email providers. */
  text: string;
  emailSubject: string;
  /** Flat structured payload (safe to POST as JSON). */
  fields: Record<string, string>;
}

export function buildSubmission(
  values: InquiryFormValues,
  options: { reference?: string; now?: Date } = {},
): BuiltSubmission {
  const reference = options.reference ?? createReferenceId(options.now);
  const now = options.now ?? new Date();
  const categoryLabel = resolveCategoryLabel(values.categoryId);
  const experienceLabel = resolveExperienceLabel(values.experience);
  const packageLabel = resolvePackageLabel(values.packageId);
  const mobile = normalizeIndianMobile(values.mobile);

  const fields: Record<string, string> = {
    reference,
    full_name: values.fullName.trim(),
    mobile: `+91${mobile}`,
    email: values.email.trim(),
    job_category: categoryLabel,
    preferred_location: values.location.trim(),
    experience_level: experienceLabel,
    selected_package: packageLabel,
    message: values.message.trim() || "—",
    consent: "Yes — candidate agreed to the privacy notice",
    submitted_at: now.toISOString(),
    source: `Website inquiry form (${siteConfig.brand.name})`,
  };

  const text = [
    `New candidate inquiry — ${reference}`,
    "",
    `Full name: ${fields.full_name}`,
    `Mobile: ${fields.mobile}`,
    `Email: ${fields.email}`,
    `Preferred job category: ${categoryLabel}`,
    `Preferred job location: ${fields.preferred_location}`,
    `Experience level: ${experienceLabel}`,
    `Selected package: ${packageLabel}`,
    "",
    "Additional message:",
    fields.message,
    "",
    "---",
    "Privacy consent: Yes (candidate agreed to the Privacy Policy notice)",
    `Submitted at: ${fields.submitted_at}`,
    `Source: ${fields.source}`,
  ].join("\n");

  const emailSubject = `New BPO inquiry ${reference} — ${categoryLabel} — ${packageLabel}`;

  return { reference, text, emailSubject, fields };
}

function withTimeout(): { signal: AbortSignal; clear: () => void } {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  return { signal: controller.signal, clear: () => clearTimeout(timer) };
}

function fail(
  code: SubmitErrorCode,
  message: string,
  reference: string,
  retryable = true,
): SubmitResult {
  return { ok: false, reference, message, retryable, code };
}

async function postJson(
  url: string,
  body: Record<string, unknown>,
  headers: Record<string, string> = {},
): Promise<Response> {
  return fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...headers,
    },
    body: JSON.stringify(body),
    signal: withTimeout().signal,
  });
}

function interpretFetchError(error: unknown, reference: string): SubmitResult {
  if (error instanceof DOMException && error.name === "AbortError") {
    return fail(
      "timeout",
      "The request took too long to respond. Please check your internet connection and try again.",
      reference,
    );
  }
  return fail(
    "network",
    "We could not reach the inquiry service. Please check your internet connection and try again, or use the WhatsApp option below.",
    reference,
  );
}

/** Submit the inquiry to the configured provider. Never fakes success. */
export async function submitInquiry(
  values: InquiryFormValues,
  options: { reference?: string; honeypot?: string; now?: Date } = {},
): Promise<SubmitResult> {
  const built = buildSubmission(values, options);

  // Honeypot field: bots fill it in. Silently accept without sending anything.
  if (options.honeypot && options.honeypot.trim() !== "") {
    return {
      ok: true,
      reference: built.reference,
      message: SUCCESS_MESSAGE,
      retryable: false,
    };
  }

  const config = formConfig;
  if (!config.isConfigured || !config.provider) {
    return fail("not-configured", config.statusMessage, built.reference, false);
  }

  try {
    switch (config.provider) {
      case "web3forms": {
        const res = await postJson("https://api.web3forms.com/submit", {
          access_key: config.web3formsAccessKey,
          subject: built.emailSubject,
          from_name: siteConfig.brand.name,
          replyto: values.email.trim(),
          botcheck: "",
          ...built.fields,
        });
        const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
        if (!res.ok || !data?.success) {
          return fail(
            "provider",
            "The inquiry service could not accept your submission right now. Please try again in a moment.",
            built.reference,
          );
        }
        break;
      }
      case "formspree": {
        const res = await postJson(`https://formspree.io/f/${encodeURIComponent(config.formspreeFormId)}`, {
          ...built.fields,
          _subject: built.emailSubject,
          _replyto: values.email.trim(),
          message: `${built.text}`,
        });
        if (!res.ok) {
          return fail(
            "provider",
            "The inquiry service could not accept your submission right now. Please try again in a moment.",
            built.reference,
          );
        }
        break;
      }
      case "formsubmit": {
        const res = await postJson(
          `https://formsubmit.co/ajax/${encodeURIComponent(config.formsubmitEmail)}`,
          {
            ...built.fields,
            _subject: built.emailSubject,
            _template: "table",
            _captcha: "false",
            message: built.text,
          },
        );
        const data = (await res.json().catch(() => null)) as { success?: string | boolean } | null;
        if (!res.ok || data?.success === "false" || data?.success === false) {
          return fail(
            "provider",
            "The inquiry service could not accept your submission right now. Please try again in a moment.",
            built.reference,
          );
        }
        break;
      }
      case "custom": {
        const res = await postJson(config.customEndpoint, built.fields);
        if (!res.ok) {
          return fail(
            "provider",
            "The inquiry service could not accept your submission right now. Please try again in a moment.",
            built.reference,
          );
        }
        break;
      }
      case "dev-log": {
        // Development only: never sends data anywhere; clearly logged.
        await new Promise((r) => setTimeout(r, 500));
        console.info(
          "[dev-log] Inquiry NOT sent anywhere (development mode). Payload:\n" + built.text,
        );
        break;
      }
    }
  } catch (error) {
    return interpretFetchError(error, built.reference);
  }

  return {
    ok: true,
    reference: built.reference,
    message: SUCCESS_MESSAGE,
    retryable: false,
  };
}
