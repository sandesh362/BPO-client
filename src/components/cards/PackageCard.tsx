import { ArrowRight, Check, Sparkles } from "lucide-react";
import { cn, buildPath } from "../../lib/utils";
import { routes } from "../../config/routes";
import { formatPrice } from "../../config/packages";
import type { ServicePackage } from "../../types";
import { Badge } from "../ui/Badge";

interface PackageCardProps {
  pkg: ServicePackage;
  /** Hide the CTA when the card is rendered inside the comparison context. */
  showCta?: boolean;
  className?: string;
  /**
   * Heading level for the package name. Home-page section already has an h2
   * above the cards (so cards use h3); the Packages page uses h2 for both the
   * section heading and the cards under the page h1.
   */
  headingLevel?: "h2" | "h3";
}

/**
 * Package pricing card. The CTA opens the inquiry page with the selected
 * package (and optional category) prefilled — no payment happens on the site.
 */
export function PackageCard({ pkg, showCta = true, className, headingLevel = "h3" }: PackageCardProps) {
  const href = buildPath(routes.inquiry, { package: pkg.id });
  const Heading = headingLevel;

  return (
    <article
      id={pkg.id}
      className={cn(
        "relative flex h-full flex-col rounded-3xl border bg-white p-6 shadow-card transition-all duration-300 sm:p-7",
        pkg.highlighted
          ? "border-brand-500 shadow-[0_24px_60px_-24px_rgb(49_92_245/0.45)] ring-1 ring-brand-500 lg:-translate-y-2"
          : "border-line hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover",
        className,
      )}
    >
      {pkg.highlighted ? (
        <div
          aria-hidden="true"
          className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-brand-500 to-transparent sm:inset-x-8"
        />
      ) : null}

      <div className="flex items-center justify-between gap-3">
        <Heading className="text-[1.15rem] font-extrabold tracking-[-0.01em] text-ink-900">{pkg.name}</Heading>
        {pkg.badge ? (
          <Badge tone={pkg.highlighted ? "brand" : "neutral"}>
            <Sparkles className="size-3" aria-hidden="true" />
            {pkg.badge}
          </Badge>
        ) : null}
      </div>
      <p className="mt-1.5 min-h-[2.6rem] text-[0.9rem] leading-relaxed text-slate-500">{pkg.tagline}</p>

      <div className="mt-5 flex items-end gap-1.5">
        <span className="pb-1.5 text-[0.78rem] font-bold tracking-wide text-slate-500 uppercase">
          {pkg.priceNote}
        </span>
        <span className="text-[2.6rem] leading-none font-extrabold tracking-[-0.04em] text-ink-900">
          {formatPrice(pkg.price)}
        </span>
        {pkg.priceSuffix ? (
          <span className="pb-1.5 text-[0.85rem] font-semibold text-slate-500">{pkg.priceSuffix}</span>
        ) : null}
      </div>
      <p className="mt-1.5 text-[0.78rem] text-slate-400">
        Final scope and any applicable taxes are confirmed before you commit.
      </p>

      <hr className="my-5 border-line" />

      <ul className="space-y-3">
        {pkg.features.map((feature) => (
          <li key={feature.label} className="flex items-start gap-2.5 text-[0.9rem] leading-snug text-ink-700">
            <span
              aria-hidden="true"
              className={cn(
                "mt-0.5 grid size-[1.15rem] shrink-0 place-items-center rounded-full",
                pkg.highlighted ? "bg-brand-500 text-white" : "bg-mint-50 text-mint-600",
              )}
            >
              <Check className="size-3" strokeWidth={3} />
            </span>
            <span>
              {feature.label}
              {feature.note ? (
                <span className="mt-0.5 block text-[0.78rem] text-slate-400">{feature.note}</span>
              ) : null}
            </span>
          </li>
        ))}
      </ul>

      {showCta ? (
        <div className="mt-auto pt-7">
          <a
            href={href}
            className={cn(
              "flex h-11 w-full items-center justify-center gap-2 rounded-full px-5 text-[0.92rem] font-bold transition-all duration-200",
              pkg.highlighted
                ? "bg-brand-500 text-white shadow-[0_12px_26px_-12px_rgb(49_92_245/0.75)] hover:bg-brand-600"
                : "border border-line-strong bg-white text-ink-900 hover:border-ink-900/30 hover:bg-mist-50",
            )}
          >
            {pkg.ctaLabel}
            <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden="true" />
            <span className="sr-only"> — opens the inquiry form with {pkg.name} preselected</span>
          </a>
        </div>
      ) : null}
    </article>
  );
}
