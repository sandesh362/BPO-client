import { routes } from "./routes";

export interface NavLinkItem {
  label: string;
  /** Path including an optional hash, e.g. "/#how-it-works". */
  to: string;
  /** Optional pathname used to resolve the active state when `to` contains a hash. */
  matchPath?: string;
}

export const primaryNav: NavLinkItem[] = [
  { label: "Home", to: routes.home },
  { label: "Job Categories", to: routes.categories },
  { label: "How It Works", to: `${routes.home}#how-it-works`, matchPath: routes.home },
  { label: "Packages", to: routes.packages },
  { label: "About Us", to: routes.about },
  { label: "Help Center", to: routes.help },
];

export const primaryCta = {
  label: "Get Job Assistance",
  to: routes.inquiry,
};

export const footerLinks = {
  explore: [
    { label: "Home", to: routes.home },
    { label: "How It Works", to: `${routes.home}#how-it-works` },
    { label: "Job Categories", to: routes.categories },
    { label: "Packages & Pricing", to: routes.packages },
    { label: "About Us", to: routes.about },
    { label: "Help Center & Contact", to: routes.help },
  ],
  packages: [
    { label: "Basic Package", to: `${routes.packages}#basic` },
    { label: "Pro Package", to: `${routes.packages}#pro` },
    { label: "Premium Package", to: `${routes.packages}#premium` },
    { label: "Compare Packages", to: `${routes.packages}#compare` },
    { label: "Start an Inquiry", to: routes.inquiry },
  ],
  legal: [
    { label: "Privacy Policy", to: routes.privacy },
    { label: "Terms and Conditions", to: routes.terms },
    { label: "Refund and Cancellation Policy", to: routes.refund },
  ],
};
