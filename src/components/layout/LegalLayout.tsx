import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { FileWarning } from "lucide-react";
import { legalContent } from "../../config/content";
import { routes } from "../../config/routes";
import { siteConfig } from "../../config/site";
import { PageHeader } from "../ui/Prose";
import { PlaceholderChip } from "../ui/PlaceholderChip";

export interface LegalSection {
  id: string;
  heading: string;
  body: ReactNode;
}

interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSection[];
  /** Draft label, e.g. "Draft 1 — pending business review". */
  draftLabel: string;
}

/**
 * Shared layout for the draft legal templates: draft notice, table of contents,
 * numbered sections and an owner-review checklist. These pages are templates
 * for review — not a claim of legal compliance.
 */
export function LegalPageLayout({ eyebrow, title, intro, sections, draftLabel }: LegalPageLayoutProps) {
  const legalName = siteConfig.legalEntity.legalName;

  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} lead={intro}>
        <div className="flex flex-wrap items-center gap-2.5 text-[0.82rem]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-100 bg-amber-50 px-3 py-1.5 font-bold text-amber-700">
            <FileWarning className="size-3.5" aria-hidden="true" />
            {draftLabel}
          </span>
          <span className="text-slate-500">
            {legalContent.lastUpdatedLabel}: {new Date().toISOString().slice(0, 10)}
          </span>
        </div>
      </PageHeader>

      <div className="bg-white py-12 sm:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* TOC */}
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div className="rounded-2xl border border-line bg-mist-50 p-5">
              <p className="text-[0.76rem] font-bold tracking-[0.14em] text-slate-500 uppercase">
                On this page
              </p>
              <ol className="mt-3 space-y-2">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="group flex items-start gap-2.5 text-[0.88rem] leading-snug font-semibold text-ink-700 transition-colors hover:text-brand-600"
                    >
                      <span className="mt-px w-5 shrink-0 text-right text-[0.76rem] font-extrabold text-slate-400 group-hover:text-brand-500">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-4 rounded-2xl border border-amber-100 bg-amber-50/70 p-4 text-[0.82rem] leading-relaxed text-ink-700">
              <p className="font-bold text-ink-900">Draft notice</p>
              <p className="mt-1">{legalContent.draftNotice}</p>
            </div>
          </nav>

          {/* Body */}
          <div className="lg:col-span-8">
            <div className="space-y-9">
              {sections.map((section, index) => (
                <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-28">
                  <h2
                    id={`${section.id}-heading`}
                    className="flex items-baseline gap-3 text-[1.22rem] font-extrabold tracking-[-0.015em] text-ink-900"
                  >
                    <span className="text-[0.82rem] font-extrabold text-brand-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-3 pl-0 text-[0.94rem] leading-relaxed text-ink-700 sm:pl-8">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>

            {/* Business identity + review checklist */}
            <section className="mt-12 rounded-2xl border border-line bg-mist-50 p-5 sm:p-6" aria-labelledby="owner-review-heading">
              <h2 id="owner-review-heading" className="text-[1.02rem] font-extrabold text-ink-900">
                Business details &amp; review checklist
              </h2>
              <p className="mt-1.5 text-[0.86rem] leading-relaxed text-slate-500">
                Before these templates are published as final legal pages, the business owner and a
                qualified professional should confirm the details below.
              </p>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-white px-3.5 py-3">
                  <dt className="text-[0.74rem] font-bold tracking-wide text-slate-500 uppercase">Legal entity name</dt>
                  <dd className="mt-1.5">
                    {legalName ? (
                      <span className="text-[0.9rem] font-semibold text-ink-900">{legalName}</span>
                    ) : (
                      <PlaceholderChip>To be provided by owner</PlaceholderChip>
                    )}
                  </dd>
                </div>
                <div className="rounded-xl border border-line bg-white px-3.5 py-3">
                  <dt className="text-[0.74rem] font-bold tracking-wide text-slate-500 uppercase">Registered address</dt>
                  <dd className="mt-1.5">
                    {siteConfig.legalEntity.registeredAddress ? (
                      <span className="text-[0.9rem] font-semibold text-ink-900">
                        {siteConfig.legalEntity.registeredAddress}
                      </span>
                    ) : (
                      <PlaceholderChip>To be provided by owner</PlaceholderChip>
                    )}
                  </dd>
                </div>
                <div className="rounded-xl border border-line bg-white px-3.5 py-3">
                  <dt className="text-[0.74rem] font-bold tracking-wide text-slate-500 uppercase">Governing jurisdiction</dt>
                  <dd className="mt-1.5">
                    {siteConfig.legalEntity.jurisdiction ? (
                      <span className="text-[0.9rem] font-semibold text-ink-900">
                        {siteConfig.legalEntity.jurisdiction}
                      </span>
                    ) : (
                      <PlaceholderChip>To be provided by owner</PlaceholderChip>
                    )}
                  </dd>
                </div>
                <div className="rounded-xl border border-line bg-white px-3.5 py-3">
                  <dt className="text-[0.74rem] font-bold tracking-wide text-slate-500 uppercase">Contact for requests</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-2">
                    {siteConfig.contact.email ? (
                      <a href={`mailto:${siteConfig.contact.email}`} className="text-link text-[0.88rem]">
                        {siteConfig.contact.email}
                      </a>
                    ) : (
                      <PlaceholderChip>Email not configured yet</PlaceholderChip>
                    )}
                  </dd>
                </div>
              </dl>
              <ul className="mt-5 grid gap-2 text-[0.86rem] leading-relaxed text-slate-500 sm:grid-cols-2">
                {[
                  "Confirm actual data practices match this document",
                  "Confirm refund eligibility, timelines and method",
                  "Confirm prices, taxes and invoicing shown on the Packages page",
                  "Confirm grievance / contact details and response commitments",
                  "Have a qualified professional review before publishing",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-amber-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <p className="mt-8 text-[0.86rem] leading-relaxed text-slate-500">
              Related pages:{" "}
              <Link to={routes.privacy} className="text-link">
                Privacy Policy
              </Link>{" "}
              ·{" "}
              <Link to={routes.terms} className="text-link">
                Terms and Conditions
              </Link>{" "}
              ·{" "}
              <Link to={routes.refund} className="text-link">
                Refund and Cancellation Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
