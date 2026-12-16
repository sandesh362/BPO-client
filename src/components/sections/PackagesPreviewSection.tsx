import { ArrowRight, Info } from "lucide-react";
import { Link } from "react-router-dom";
import { homeContent } from "../../config/content";
import { packages } from "../../config/packages";
import { routes } from "../../config/routes";
import { PackageCard } from "../cards/PackageCard";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/Prose";

export function PackagesPreviewSection() {
  const { packages: content } = homeContent;

  return (
    <section
      id="packages-preview"
      className="relative overflow-hidden bg-mist-50 py-20 sm:py-28"
      aria-labelledby="packages-preview-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[24rem] w-[42rem] -translate-x-1/2 rounded-full bg-brand-500/8 blur-3xl"
      />
      <div className="container-page relative">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
          subtitle={content.subtitle}
          titleId="packages-preview-heading"
        />

        <div className="mt-12 grid items-stretch gap-5 md:grid-cols-3 md:gap-5 lg:gap-6 lg:px-4">
          {packages.map((pkg, index) => (
            <Reveal key={pkg.id} delay={index * 100} className="h-full">
              <PackageCard pkg={pkg} className="h-full" />
            </Reveal>
          ))}
        </div>

        <div className="mt-9 flex flex-col items-center gap-4">
          <Link
            to={`${routes.packages}#compare`}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-white px-5 text-[0.9rem] font-bold text-ink-900 transition-colors hover:border-ink-900/25 hover:bg-white"
          >
            {content.compareCta}
            <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden="true" />
          </Link>
          <p className="flex max-w-2xl items-start justify-center gap-2 text-center text-[0.83rem] leading-relaxed text-slate-500">
            <Info className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden="true" />
            <span>{content.note}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
