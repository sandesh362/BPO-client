import type { LucideIcon } from "lucide-react";

export type CategoryGroupId = "customer-interaction" | "operations-administration" | "leadership-supervision";

export interface CategoryGroup {
  id: CategoryGroupId;
  title: string;
  description: string;
}

export interface JobCategory {
  /** Stable identifier used in URLs, form values and configs. */
  id: string;
  name: string;
  /** Short label used on compact cards and chips. */
  shortName: string;
  group: CategoryGroupId;
  /** One-line description for home-page cards. */
  summary: string;
  /** Fuller description for the Job Categories page. */
  description: string;
  /** Typical kinds of work — descriptive only, never vacancy claims. */
  typicalWork: string[];
  /** Reserved Lucide icon component (selected in the category icon registry). */
  icon: LucideIcon;
  /** Show on the home page "Explore BPO Career Opportunities" grid. */
  featuredOnHome: boolean;
}

export type PackageTier = "basic" | "pro" | "premium";

export interface PackageFeature {
  label: string;
  /** Short helper text clarifying scope honestly. */
  note?: string;
  /** Whether this feature is included in the package (for comparison table). */
  included: boolean;
}

export interface ServicePackage {
  id: PackageTier;
  name: string;
  /** Marketing positioning line — honest, no guarantees. */
  tagline: string;
  /** Starting price in whole Indian rupees (₹). Editable in one place. */
  price: number;
  priceSuffix: string;
  /** Short qualifier clarifying that the shown amount is a starting price. */
  priceNote: string;
  description: string;
  features: PackageFeature[];
  ctaLabel: string;
  /** Subtle visual emphasis for the recommended tier. */
  highlighted: boolean;
  badge?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "general" | "packages" | "process" | "privacy";
}

export type ExperienceLevel = "fresher" | "lt-1" | "1-3" | "3-5" | "5-plus";

export interface ExperienceOption {
  value: ExperienceLevel;
  label: string;
}

export interface InquirySubmission {
  fullName: string;
  mobile: string;
  email: string;
  categoryId: string;
  location: string;
  experience: ExperienceLevel;
  packageId: string;
  message: string;
}

export type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string; reference: string }
  | { status: "error"; message: string; canRetry: boolean; fallback: "whatsapp" | "email" | null };
