import { ArrowRight, Info, MessageCircle, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { packagesPageContent } from "../config/content";
import { comparisonRows, formatPrice, packageFaqs, packages, packageTiers } from "../config/packages";
import { routeMeta, routes } from "../config/routes";
import { useSeo } from "../hooks/useSeo";
import { PageHeader, SectionHeading } from "../components/ui/Prose";
import { PackageCard } from "../components/cards/PackageCard";
import { Accordion } from "../components/ui/Accordion";
import { Callout } from "../components/ui/Callout";
import { Reveal } from "../components/ui/Reveal";
import { cn } from "../lib/utils";
import { buildWhatsAppLink } from "../lib/whatsapp";

function ComparisonMark({
  value,
  qualifier,
}: {
  value: boolean | "partial";
  qualifier?: string;
}) {
  if (value === false) {
    return (
      <span className="inline-flex flex-col items-center gap-1">
        <span
          aria-hidden="true"
          className="grid size-6 place-items-center rounded-full bg-mist-100 text-slate-400"
        >
          <svg viewBox="0 0 16 16" className="size-3" fill="none">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </span>
        <span className="text-[0.72rem] font-semibold text-slate-400">Not included</span>
      </span>
    );
  }
  return (
    <span className="inline-flex flex-col items-center gap-1">
      <span
        aria-hidden="true"
        className={cn(
          "grid size-6 place-items-center rounded-full text-white",
          value === "partial" ? "bg-brand-300" : "bg-mint-500",
        )}
      >
        <svg viewBox="0 0 16 16" className="size-3" fill="none">
          <path
            d="M3.2 8.6l3 3 6.6-7.2"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="max-w-[9rem] text-center text-[0.72rem] leading-tight font-semibold text-slate-500">
        {value === "partial" ? (qualifier ?? "Basic") : (qualifier ?? "Included")}
      </span>
    </span>
  );
}

export function PackagesPage() {
  const meta = routeMeta.packages;
  const whatsapp = buildWhatsAppLink();

  useSeo({
    title: meta.title,
    description: meta.description,
    path: meta.path,
  });

  return (
    <>
      <PageHeader eyebrow={packagesPageContent.eyebrow} title={packagesPageContent.title} lead={packagesPageContent.subtitle}>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#compare"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-500 px-5 text-[0.9rem] font-bold text-white shadow-[0_12px_26px_-12px_rgb(49_92_245/0.7)] transition-colors hover:bg-brand-600"
          >
            Compare packages
            <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden="true" />
          </a>
          <Link
            to={routes.inquiry}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-white px-5 text-[0.9rem] font-bold text-ink-900 transition-colors hover:bg-mist-50"
          >
            Start an inquiry
          </Link>
        </div>
      </PageHeader>

      {/* Package cards */}
      <section className="bg-white py-14 sm:py-18" aria-labelledby="packages-list-heading">
        <div className="container-page">
          <h2 id="packages-list-heading" className="sr-only">
            Basic, Pro and Premium packages
          </h2>
          <div className="grid items-stretch gap-5 md:grid-cols-3 lg:gap-6 lg:px-2 lg:pt-2">
            {packages.map((pkg, index) => (
              <Reveal key={pkg.id} delay={index * 90} className="h-full">
                <PackageCard pkg={pkg} headingLevel="h2" className="h-full" />
              </Reveal>
            ))}
          </div>

          <Callout tone="notice" className="mt-10">
            <p>{packagesPageContent.disclaimer}</p>
          </Callout>
        </div>
      </section>

      {/* Comparison table */}
      <section id="compare" className="scroll-mt-24 border-t border-line bg-mist-50 py-16 sm:py-20" aria-labelledby="compare-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow="Feature comparison"
            title={packagesPageContent.compareTitle}
            subtitle={packagesPageContent.compareSubtitle}
            titleId="compare-heading"
          />

          <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-white shadow-card">
            {/* Scrollable regions must be keyboard-focusable (WCAG 2.1.1) so keyboard
                users can scroll the comparison table. */}
            <div
              className="relative overflow-x-auto"
              role="region"
              aria-label="Package comparison table — scroll horizontally to see all packages"
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
            >
              <table className="w-full min-w-[44rem] border-collapse text-left text-[0.9rem]">
                <caption className="sr-only">
                  Feature comparison of the Basic, Pro and Premium BPO job assistance packages
                </caption>
                <thead>
                  <tr className="border-b border-line bg-mist-50/70">
                    <th scope="col" className="w-[38%] px-5 py-4 text-[0.78rem] font-bold tracking-[0.1em] text-slate-500 uppercase sm:px-6">
                      What's included
                    </th>
                    {packages.map((pkg) => (
                      <th
                        key={pkg.id}
                        scope="col"
                        className={cn(
                          "px-4 py-4 text-center align-bottom",
                          pkg.highlighted && "bg-brand-50/60",
                        )}
                      >
                        <span className="block text-[0.98rem] font-extrabold text-ink-900">{pkg.name}</span>
                        <span className="mt-0.5 block text-[0.78rem] font-semibold text-slate-500">
                          {pkg.priceNote} {formatPrice(pkg.price)}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {comparisonRows.map((row) => (
                    <tr key={row.id} className="align-middle">
                      <th scope="row" className="px-5 py-4 font-semibold text-ink-900 sm:px-6">
                        <span className="block">{row.label}</span>
                        {row.hint ? (
                          <span className="mt-0.5 block text-[0.78rem] font-normal text-slate-500">
                            {row.hint}
                          </span>
                        ) : null}
                      </th>
                      {packageTiers.map((tier) => {
                        const pkg = packages.find((p) => p.id === tier);
                        return (
                          <td
                            key={tier}
                            aria-label={`${pkg?.name ?? tier}: ${
                              row.values[tier] === false
                                ? "not included"
                                : row.values[tier] === "partial"
                                  ? (row.qualifiers?.[tier] ?? "basic")
                                  : (row.qualifiers?.[tier] ?? "included")
                            }`}
                            className={cn("px-4 py-4 text-center", pkg?.highlighted && "bg-brand-50/40")}
                          >
                            <ComparisonMark
                              value={row.values[tier]}
                              qualifier={row.qualifiers?.[tier]}
                            />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  <tr>
                    <th scope="row" className="px-5 py-5 text-[0.82rem] font-semibold text-slate-500 sm:px-6">
                      Choose this package
                    </th>
                    {packages.map((pkg) => (
                      <td key={pkg.id} className={cn("px-4 py-5 text-center", pkg.highlighted && "bg-brand-50/40")}>
                        <Link
                          to={`${routes.inquiry}?package=${pkg.id}`}
                          aria-label={`Inquire about the ${pkg.name} package`}
                          className={cn(
                            "inline-flex h-10 items-center justify-center rounded-full px-4 text-[0.84rem] font-bold transition-colors",
                            pkg.highlighted
                              ? "bg-brand-500 text-white hover:bg-brand-600"
                              : "border border-line-strong bg-white text-ink-900 hover:bg-mist-50",
                          )}
                        >
                          {pkg.name}
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 text-[0.8rem] text-slate-500 sm:hidden">
            Swipe sideways to see all three packages.
          </p>
        </div>
      </section>

      {/* Package FAQs */}
      <section className="bg-white py-16 sm:py-20" aria-labelledby="package-faq-heading">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="FAQs"
              title={packagesPageContent.faqTitle}
              subtitle="Common questions about choosing and paying for a package."
              align="left"
              titleId="package-faq-heading"
            />
            <div className="mt-6 rounded-2xl border border-line bg-mist-50 p-5">
              <p className="text-[0.95rem] font-extrabold text-ink-900">{packagesPageContent.helpTitle}</p>
              <p className="mt-1.5 text-[0.88rem] leading-relaxed text-slate-500">
                {packagesPageContent.helpText}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  to={routes.inquiry}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-brand-500 px-4.5 text-[0.86rem] font-bold text-white transition-colors hover:bg-brand-600"
                >
                  Ask the team
                  <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden="true" />
                </Link>
                {whatsapp ? (
                  <a
                    href={whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-[#128C4A] px-4.5 text-[0.86rem] font-bold text-white transition-colors hover:bg-[#0f7a40]"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                ) : null}
              </div>
            </div>
            <p className="mt-5 text-[0.82rem] leading-relaxed text-slate-500">
              <Info className="mr-1.5 inline size-4 align-[-3px] text-slate-400" aria-hidden="true" />
              Read the{" "}
              <Link to={routes.refund} className="text-link">
                Refund and Cancellation Policy
              </Link>{" "}
              and{" "}
              <Link to={routes.terms} className="text-link">
                Terms and Conditions
              </Link>{" "}
              before choosing a package.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={packageFaqs} defaultOpenId="which-package" />
            <p className="mt-5 flex items-start gap-2 rounded-2xl border border-mint-100 bg-mint-50/60 px-4 py-3.5 text-[0.86rem] leading-relaxed text-ink-700">
              <ShieldCheck className="mt-0.5 size-4.5 shrink-0 text-mint-600" aria-hidden="true" />
              <span>
                <strong className="font-bold text-ink-900">Our commitment: </strong>
                actual opportunities depend on employer requirements and candidate eligibility. No
                package guarantees employment or selection.
              </span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
