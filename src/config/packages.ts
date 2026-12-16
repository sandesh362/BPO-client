import type { PackageTier, ServicePackage } from "../types";

/**
 * Service packages — the single place to edit pricing and inclusions.
 *
 * The prices below are INITIAL PROPOSED "starting at" prices provided by the
 * business owner and are intentionally easy to change. Features are proposed
 * inclusions, not contractual guarantees; the Packages page carries the
 * disclaimer and links to the Terms & Refund pages.
 *
 * Before launch, confirm for each package:
 *  - final price and whether GST / taxes apply
 *  - what is included vs. excluded
 *  - payment method and invoice details
 */

export interface ComparisonRow {
  id: string;
  label: string;
  /** Short clarifying text shown under the feature label in the table. */
  hint?: string;
  /** Whether each tier includes the feature. */
  values: Record<PackageTier, boolean | "partial">;
  /** Optional qualifier per tier (e.g. "where available"). */
  qualifiers?: Partial<Record<PackageTier, string>>;
}

export const packageTiers: PackageTier[] = ["basic", "pro", "premium"];

export const packages: ServicePackage[] = [
  {
    id: "basic",
    name: "Basic",
    tagline: "For candidates looking for an affordable starting point.",
    price: 15,
    priceSuffix: "",
    priceNote: "Starting at",
    description:
      "A simple way to start exploring BPO roles with basic guidance and interview-related information.",
    features: [
      {
        label: "Access to relevant job and interview information",
        included: true,
      },
      {
        label: "Basic guidance about suitable opportunities",
        included: true,
      },
      {
        label: "Candidate inquiry and communication",
        included: true,
      },
      {
        label: "Basic interview-related assistance",
        note: "As specified by the business",
        included: true,
      },
    ],
    ctaLabel: "Choose Basic",
    highlighted: false,
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For candidates who want more personalized support.",
    price: 199,
    priceSuffix: "",
    priceNote: "Starting at",
    description:
      "More personal attention — your preferences are reviewed and matched with suitable opportunities.",
    features: [
      {
        label: "Personalized job preference review",
        included: true,
      },
      {
        label: "Assistance identifying relevant opportunities",
        included: true,
      },
      {
        label: "Interview scheduling coordination",
        note: "Where available",
        included: true,
      },
      {
        label: "Guidance based on experience, role and location",
        included: true,
      },
      {
        label: "Follow-up assistance",
        note: "As defined by the service",
        included: true,
      },
    ],
    ctaLabel: "Choose Pro",
    highlighted: true,
    badge: "Most chosen",
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "For candidates seeking a higher level of placement assistance.",
    price: 490,
    priceSuffix: "",
    priceNote: "Starting at",
    description:
      "Priority attention for your inquiry — personalized matching and interview coordination support.",
    features: [
      {
        label: "Priority candidate inquiry handling",
        included: true,
      },
      {
        label: "Personalized job matching",
        included: true,
      },
      {
        label: "Interview coordination with participating employers",
        note: "Where available",
        included: true,
      },
      {
        label: "Role-specific assistance",
        included: true,
      },
      {
        label: "Follow-up support",
        note: "According to the service terms",
        included: true,
      },
    ],
    ctaLabel: "Choose Premium",
    highlighted: false,
  },
];

export function getPackageById(id: string): ServicePackage | undefined {
  return packages.find((p) => p.id === id);
}

export function getPackageName(id: string): string | undefined {
  return getPackageById(id)?.name;
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: price % 1 === 0 ? 0 : 2,
  }).format(price);
}

/** Feature-by-feature comparison used on the Packages page. */
export const comparisonRows: ComparisonRow[] = [
  {
    id: "job-info",
    label: "Relevant job and interview information",
    hint: "Information shared based on what is available",
    values: { basic: true, pro: true, premium: true },
  },
  {
    id: "basic-guidance",
    label: "Guidance about suitable opportunities",
    values: { basic: true, pro: true, premium: true },
    qualifiers: { pro: "Personalized", premium: "Personalized" },
  },
  {
    id: "preference-review",
    label: "Personalized job preference review",
    hint: "Your role, experience and location preferences reviewed in detail",
    values: { basic: false, pro: true, premium: true },
  },
  {
    id: "matching",
    label: "Assistance identifying relevant opportunities",
    values: { basic: "partial", pro: true, premium: true },
    qualifiers: { basic: "Basic guidance", premium: "Personalized matching" },
  },
  {
    id: "interview-coordination",
    label: "Interview scheduling coordination",
    hint: "Depends on employer requirements and availability",
    values: { basic: false, pro: true, premium: true },
    qualifiers: { pro: "Where available", premium: "With participating employers, where available" },
  },
  {
    id: "role-guidance",
    label: "Guidance based on experience, role and location",
    values: { basic: false, pro: true, premium: true },
    qualifiers: { premium: "Role-specific" },
  },
  {
    id: "priority",
    label: "Priority inquiry handling",
    values: { basic: false, pro: false, premium: true },
  },
  {
    id: "follow-up",
    label: "Follow-up assistance",
    hint: "Scope and duration as defined by the service terms",
    values: { basic: false, pro: true, premium: true },
    qualifiers: { pro: "As defined by the service", premium: "According to service terms" },
  },
];

/**
 * FAQs about package selection. Shown on the Packages page and Help Center.
 */
export const packageFaqs = [
  {
    id: "which-package",
    category: "packages" as const,
    question: "How do I choose between the Basic, Pro and Premium packages?",
    answer:
      "Choose Basic if you want an affordable starting point with basic guidance and interview-related information. Choose Pro if you want a personalized preference review and interview scheduling coordination where available. Choose Premium if you want priority handling, personalized matching and interview coordination support. If you are unsure, send an inquiry and mention your preference — the team will guide you honestly.",
  },
  {
    id: "starting-price",
    category: "packages" as const,
    question: "Why do the package prices say “Starting at”?",
    answer:
      "The published amounts are starting prices. The final scope may differ depending on your preferred role, location and the type of assistance you need. Any applicable charges are shared with you before you confirm a package.",
  },
  {
    id: "job-guarantee",
    category: "packages" as const,
    question: "Does a paid package guarantee a job?",
    answer:
      "No. Packages cover job-search assistance, matching support and interview coordination according to the scope of the package you select. Actual opportunities and selection depend on employer requirements, your eligibility and the employer's hiring process. No package guarantees employment or selection.",
  },
  {
    id: "how-to-pay",
    category: "packages" as const,
    question: "How do I pay for a package?",
    answer:
      "Online payment is not available on this website yet. After you send an inquiry, the team will contact you with the confirmed package scope and the available payment options.",
  },
  {
    id: "taxes",
    category: "packages" as const,
    question: "Are taxes included in the package prices?",
    answer:
      "The applicable taxes, if any, will be confirmed with you before you choose a package. Final pricing including taxes is shared during the inquiry follow-up.",
  },
  {
    id: "change-package",
    category: "packages" as const,
    question: "Can I change my package after sending an inquiry?",
    answer:
      "Yes. Before the service begins, you can tell the team that you would like to change your package and they will share the updated scope. Refund and cancellation requests are handled according to the Refund and Cancellation Policy.",
  },
];
