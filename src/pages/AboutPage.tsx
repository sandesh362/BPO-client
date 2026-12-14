import { ArrowRight, CheckCircle2, Handshake, ListChecks, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { aboutPageContent } from "../config/content";
import { routeMeta, routes } from "../config/routes";
import { siteConfig } from "../config/site";
import { useSeo } from "../hooks/useSeo";
import { PageHeader, SectionHeading } from "../components/ui/Prose";
import { Reveal } from "../components/ui/Reveal";
import { PlaceholderChip } from "../components/ui/PlaceholderChip";
import aboutImg from "../assets/images/about-team-1080.webp";
import aboutImgSm from "../assets/images/about-team-640.webp";
import officeImg from "../assets/images/office-floor-1200.webp";
import officeImgSm from "../assets/images/office-floor-680.webp";

const doIcons = [ListChecks, Handshake, ShieldCheck] as const;

export function AboutPage() {
  const meta = routeMeta.about;
  const { whatWeDo, principles, placeholders } = aboutPageContent;

  useSeo({ title: meta.title, description: meta.description, path: meta.path });

  return (
    <>
      <PageHeader eyebrow={aboutPageContent.eyebrow} title={aboutPageContent.title} lead={aboutPageContent.lead} />

      {/* Lead image + mission */}
      <section className="bg-white py-14 sm:py-20" aria-labelledby="mission-heading">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <figure className="lg:col-span-7">
            <div className="overflow-hidden rounded-[2rem] border border-line shadow-card">
              <img
                src={aboutImg}
                srcSet={`${aboutImgSm} 640w, ${aboutImg} 1080w`}
                sizes="(min-width: 1024px) 52rem, 92vw"
                width={1080}
                height={725}
                alt={aboutPageContent.imageAlt}
                loading="lazy"
                decoding="async"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
          </figure>
          <div className="lg:col-span-5">
            <p className="eyebrow text-brand-600">Our mission</p>
            <h2 id="mission-heading" className="mt-3 text-h2 font-extrabold text-ink-900">
              {aboutPageContent.mission.title}
            </h2>
            <p className="mt-4 text-[1rem] leading-relaxed text-slate-500">{aboutPageContent.mission.body}</p>
            <p className="mt-4 text-[1rem] leading-relaxed text-slate-500">
              {siteConfig.brand.name} is built around one idea: choosing a BPO career path should not
              depend on guesswork. Clear roles, clear packages, clear expectations.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={routes.inquiry}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-500 px-5 text-[0.9rem] font-bold text-white shadow-[0_12px_26px_-12px_rgb(49_92_245/0.7)] transition-colors hover:bg-brand-600"
              >
                Start an inquiry
                <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden="true" />
              </Link>
              <Link
                to={routes.packages}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-white px-5 text-[0.9rem] font-bold text-ink-900 transition-colors hover:bg-mist-50"
              >
                See packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="border-y border-line bg-mist-50 py-16 sm:py-20" aria-labelledby="what-we-do-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we do"
            title={whatWeDo.title}
            subtitle="Three practical ways we support your BPO job search."
            titleId="what-we-do-heading"
          />
          <ol className="mt-10 grid gap-5 lg:grid-cols-3">
            {whatWeDo.points.map((point, index) => {
              const Icon = doIcons[index] ?? ListChecks;
              return (
                <Reveal key={point.title} as="li" delay={index * 90} className="h-full">
                  <div className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-card sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 ring-inset" aria-hidden="true">
                        <Icon className="size-5" strokeWidth={2} />
                      </span>
                      <span className="text-[0.76rem] font-extrabold tracking-[0.14em] text-slate-400">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[1.12rem] font-extrabold tracking-[-0.01em] text-ink-900">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-[0.92rem] leading-relaxed text-slate-500">{point.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Principles + office image */}
      <section className="bg-white py-16 sm:py-20" aria-labelledby="principles-heading">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Our approach"
              title={principles.title}
              subtitle="The standards we hold ourselves to, in plain language."
              align="left"
              titleId="principles-heading"
            />
            <ul className="mt-8 space-y-6">
              {principles.items.map((item) => (
                <li key={item.title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-mint-50 text-mint-600" aria-hidden="true">
                    <CheckCircle2 className="size-4.5" strokeWidth={2.2} />
                  </span>
                  <div>
                    <h3 className="text-[1.02rem] font-extrabold text-ink-900">{item.title}</h3>
                    <p className="mt-1 text-[0.92rem] leading-relaxed text-slate-500">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <figure className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-line shadow-card">
              <img
                src={officeImg}
                srcSet={`${officeImgSm} 680w, ${officeImg} 1200w`}
                sizes="(min-width: 1024px) 44rem, 92vw"
                width={1200}
                height={670}
                alt="A bright, modern business process outsourcing office floor with professionals at workstations"
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[0.8rem] text-slate-400">
              Image for illustration only — it does not depict a specific employer or partner.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Owner-supplied details (clearly marked placeholders) */}
      <section className="border-t border-line bg-mist-50 py-14 sm:py-16" aria-labelledby="company-details-heading">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Company details"
              title="Being completed — nothing invented."
              subtitle="We publish business details only after the owner confirms them. These are shown as internal placeholders for now."
              align="left"
              titleId="company-details-heading"
            />
          </div>
          <div className="lg:col-span-7">
          <dl className="grid gap-3 sm:grid-cols-2">
            {placeholders.map((item) => (
              <div key={item.label} className="rounded-2xl border border-line bg-white px-4 py-3.5">
                <dt className="text-[0.78rem] font-bold tracking-wide text-slate-500 uppercase">{item.label}</dt>
                <dd className="mt-1.5">
                  {item.value ? (
                    <span className="text-[0.92rem] font-semibold text-ink-900">{item.value}</span>
                  ) : (
                    <PlaceholderChip>To be provided by owner</PlaceholderChip>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 rounded-2xl border border-dashed border-slate-300 bg-white/60 px-4 py-3.5 text-[0.83rem] leading-relaxed text-slate-500">
            Developer note: fill these in{" "}
            <code className="rounded bg-mist-100 px-1 py-0.5 font-mono text-[0.78rem]">
              src/config/content.ts → aboutPageContent.placeholders
            </code>{" "}
            once the owner provides approved details.
          </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-16 sm:py-20" aria-labelledby="about-cta-heading">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-mist-50 px-6 py-10 sm:px-10 lg:px-14">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-soft opacity-50" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2 id="about-cta-heading" className="text-h2 font-extrabold text-ink-900">
                  {aboutPageContent.closingCta.title}
                </h2>
                <p className="mt-2.5 text-[0.98rem] leading-relaxed text-slate-500">
                  {aboutPageContent.closingCta.text}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  to={routes.inquiry}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-500 px-5 text-[0.9rem] font-bold text-white shadow-[0_12px_26px_-12px_rgb(49_92_245/0.7)] transition-colors hover:bg-brand-600"
                >
                  {aboutPageContent.closingCta.primaryCta}
                  <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden="true" />
                </Link>
                <Link
                  to={routes.packages}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-white px-5 text-[0.9rem] font-bold text-ink-900 transition-colors hover:bg-white"
                >
                  {aboutPageContent.closingCta.secondaryCta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
