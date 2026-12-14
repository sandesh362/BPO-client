import {
  inquiryFieldLimits,
  inquiryValidationMessages as msg,
} from "../config/inquiry";
import { jobCategories } from "../config/categories";
import { packages } from "../config/packages";
import { experienceOptions } from "../config/inquiry";
import type { ExperienceLevel } from "../types";

/**
 * Client-side validation for the candidate inquiry form.
 * Validation is duplicated on the receiving service side (form provider
 * required-fields / spam protection) — never rely on the browser alone.
 */

export interface InquiryFormValues {
  fullName: string;
  mobile: string;
  email: string;
  categoryId: string;
  location: string;
  experience: ExperienceLevel | "";
  packageId: string;
  message: string;
  consent: boolean;
}

export type InquiryField = keyof InquiryFormValues;

export type InquiryErrors = Partial<Record<InquiryField, string>>;

/** Keep digits only and normalise an Indian mobile number to 10 digits. */
export function normalizeIndianMobile(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  // Strip a leading country code (91) or trunk prefix (0) if the user typed it.
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

export function isValidIndianMobile(raw: string): boolean {
  const digits = normalizeIndianMobile(raw);
  return /^[6-9]\d{9}$/.test(digits);
}

export function isValidEmail(raw: string): boolean {
  const value = raw.trim();
  if (value.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export function validateFullName(value: string): string | undefined {
  const v = value.trim();
  if (!v) return msg.fullNameRequired;
  if (v.length < inquiryFieldLimits.fullName.min) return msg.fullNameShort;
  if (v.length > inquiryFieldLimits.fullName.max) return msg.fullNameLong;
  return undefined;
}

export function validateMobile(value: string): string | undefined {
  if (!value.trim()) return msg.mobileRequired;
  if (!isValidIndianMobile(value)) return msg.mobileInvalid;
  return undefined;
}

export function validateEmail(value: string): string | undefined {
  if (!value.trim()) return msg.emailRequired;
  if (!isValidEmail(value)) return msg.emailInvalid;
  return undefined;
}

export function validateCategory(value: string): string | undefined {
  if (!value) return msg.categoryRequired;
  const valid = value === "not-sure" || jobCategories.some((c) => c.id === value);
  return valid ? undefined : msg.categoryRequired;
}

export function validateLocation(value: string): string | undefined {
  const v = value.trim();
  if (!v) return msg.locationRequired;
  if (v.length < inquiryFieldLimits.location.min) return msg.locationShort;
  if (v.length > inquiryFieldLimits.location.max) return msg.locationShort;
  return undefined;
}

export function validateExperience(value: string): string | undefined {
  if (!value) return msg.experienceRequired;
  return experienceOptions.some((o) => o.value === value) ? undefined : msg.experienceRequired;
}

export function validatePackage(value: string): string | undefined {
  if (!value) return msg.packageRequired;
  return packages.some((p) => p.id === value) ? undefined : msg.packageRequired;
}

export function validateConsent(value: boolean): string | undefined {
  return value ? undefined : msg.consentRequired;
}

export function validateField(field: InquiryField, values: InquiryFormValues): string | undefined {
  switch (field) {
    case "fullName":
      return validateFullName(values.fullName);
    case "mobile":
      return validateMobile(values.mobile);
    case "email":
      return validateEmail(values.email);
    case "categoryId":
      return validateCategory(values.categoryId);
    case "location":
      return validateLocation(values.location);
    case "experience":
      return validateExperience(values.experience);
    case "packageId":
      return validatePackage(values.packageId);
    case "consent":
      return validateConsent(values.consent);
    case "message":
      return undefined;
    default:
      return undefined;
  }
}

/** Validate the whole form; returns a map of field → error message. */
export function validateInquiry(values: InquiryFormValues): InquiryErrors {
  const errors: InquiryErrors = {};
  const fields: InquiryField[] = [
    "fullName",
    "mobile",
    "email",
    "categoryId",
    "location",
    "experience",
    "packageId",
    "consent",
  ];
  for (const field of fields) {
    const error = validateField(field, values);
    if (error) errors[field] = error;
  }
  return errors;
}

export function hasErrors(errors: InquiryErrors): boolean {
  return Object.keys(errors).length > 0;
}

/** Pretty formatting for an Indian mobile number (98765 43210). */
export function formatMobileDisplay(raw: string): string {
  const digits = normalizeIndianMobile(raw);
  if (digits.length !== 10) return raw;
  return `${digits.slice(0, 5)} ${digits.slice(5)}`;
}
