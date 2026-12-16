import type { ExperienceOption } from "../types";

/**
 * Inquiry form configuration — options, limits and validation messages.
 * Category and package options are sourced directly from their config files,
 * so the form always matches the website's configuration.
 */

export const experienceOptions: ExperienceOption[] = [
  { value: "fresher", label: "Fresher" },
  { value: "lt-1", label: "Less than one year" },
  { value: "1-3", label: "1–3 years" },
  { value: "3-5", label: "3–5 years" },
  { value: "5-plus", label: "More than five years" },
];

export const inquiryFieldLimits = {
  fullName: { min: 2, max: 80 },
  location: { min: 2, max: 80 },
  message: { min: 0, max: 1000 },
  mobileDigits: 10,
} as const;

export const inquiryValidationMessages = {
  fullNameRequired: "Please enter your full name.",
  fullNameShort: "Your name looks too short — please enter your full name.",
  fullNameLong: `Please keep your name under ${inquiryFieldLimits.fullName.max} characters.`,
  mobileRequired: "Please enter your mobile number.",
  mobileInvalid:
    "Please enter a valid 10-digit Indian mobile number (for example, 98765 43210).",
  emailRequired: "Please enter your email address.",
  emailInvalid: "Please enter a valid email address (for example, name@example.com).",
  categoryRequired: "Please select your preferred job category.",
  locationRequired: "Please enter your preferred job location (or type “Anywhere in India”).",
  locationShort: "Please enter a valid location.",
  experienceRequired: "Please select your experience level.",
  packageRequired: "Please select a package.",
  consentRequired: "Please agree to the privacy notice so we can process your inquiry.",
} as const;

/** Local-storage key used only to prevent accidental duplicate submissions. */
export const lastSubmissionStorageKey = "ga-manpower-solutions:last-submission";

/** Duplicate-submission guard window (milliseconds). No candidate data is stored. */
export const duplicateSubmissionWindowMs = 60_000;
