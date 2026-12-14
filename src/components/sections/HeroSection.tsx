import { ArrowRight, BadgeCheck, MessageCircle, Route } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";
import { homeContent } from "../../config/content";
import { routes } from "../../config/routes";
import { jobCategories } from "../../config/categories";
import { buildWhatsAppLink } from "../../lib/whatsapp";
import heroImg from "../../assets/images/hero-support-840.webp";
import heroImgSm from "../../assets/images/hero-support-560.webp";

/**
 * Home hero — editorial split layout inspired by the supplied reference:
 * bright airy canvas, strong headline on the left, professional photography on
 * the right with restrained floating cards communicating the assistance path.
 */
export function HeroSection() {
  const { hero } = homeContent;
  const whatsapp = buildWhatsAppLink();
  const topCategories = jobCategories.filter((c) => c.featuredOnHome).slice(0, 4);

  return (
    <section className="hero-canvas relative overflow-hidden" aria-labelledby="hero-heading">
      {/* Subtle grid texture, faded toward the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-soft opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_78%)]"
      />
      {/* Soft decorative rings behind the photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-[-10rem] hidden size-[34rem] rounded-full border border-brand-500/15 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-[-4rem] hidden size-[24rem] rounded-full border border-brand-500/15 lg:block"
      />

      <div className="container-page relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20 xl:gap-12">
        {/* Copy */}
        <div className="lg:col-span-6 xl:col-span-6">
          <p className="eyebrow animate-fade-in text-brand-600">{hero.eyebrow}</p>
          <h1
            id="hero-heading"
            className="mt-4 text-hero font-extrabold text-ink-900"
          >
            Find Your Place in the{" "}
            <span className="relative inline-block text-brand-600">
              BPO Industry.
              <svg
                aria-hidden="true"
                viewBox="0 0 220 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1.5 left-0 h-2.5 w-full text-mint-500/80"
              >
                <path
                  d="M3 9 C 40 2, 80 2, 112 6 S 185 10, 217 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-slate-500 sm:text-[1.12rem]">
            {hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to={routes.inquiry}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-500 px-6 text-[0.97rem] font-bold text-white shadow-[0_14px_30px_-12px_rgb(49_92_245/0.7)] transition-all hover:bg-brand-600 sm:h-[3.25rem] sm:px-7"
            >
              {hero.primaryCta}
              <ArrowRight className="size-4.5" strokeWidth={2.4} aria-hidden="true" />
            </Link>
            <a
              href={`${routes.home}#packages-preview`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line-strong bg-white/80 px-6 text-[0.97rem] font-bold text-ink-900 backdrop-blur transition-all hover:border-ink-900/25 hover:bg-white sm:h-[3.25rem] sm:px-7"
            >
              {hero.secondaryCta}
            </a>
          </div>

          {/* Honest service facts (no fabricated statistics) */}
          <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[0.84rem] font-semibold text-slate-500">
            <li className="inline-flex items-center gap-1.5">
              <BadgeCheck className="size-4 text-mint-600" aria-hidden="true" />
              BPO &amp; customer support roles only
            </li>
            <li className="inline-flex items-center gap-1.5">
              <BadgeCheck className="size-4 text-mint-600" aria-hidden="true" />
              Freshers &amp; experienced candidates
            </li>
            <li className="inline-flex items-center gap-1.5">
              <BadgeCheck className="size-4 text-mint-600" aria-hidden="true" />
              Free to send an inquiry
            </li>
          </ul>
        </div>

        {/* Visual */}
        <div className="relative lg:col-span-6 xl:col-span-6">
          <div className="relative mx-auto max-w-[30rem] lg:ml-auto lg:max-w-[29rem]">
            {/* Photo card */}
            <figure className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-float">
              <img
                src={heroImg}
                srcSet={`${heroImgSm} 560w, ${heroImg} 840w`}
                sizes="(min-width: 1024px) 29rem, (min-width: 640px) 30rem, 92vw"
                width={840}
                height={1043}
                alt={hero.photoAlt}
                fetchPriority="high"
                decoding="async"
                className="aspect-[5/6] w-full object-cover object-[50%_35%]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-900/35 via-transparent to-transparent"
              />

              {/* Bottom in-photo chip: categories snapshot */}
              <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <div className="rounded-2xl border border-white/20 bg-navy-900/70 p-3.5 backdrop-blur-md">
                  <p className="text-[0.7rem] font-bold tracking-[0.14em] text-white/60 uppercase">
                    Roles we assist with
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {topCategories.map((category) => (
                      <Link
                        key={category.id}
                        to={`${routes.categories}#${category.id}`}
                        className="rounded-full bg-white/12 px-2.5 py-1 text-[0.74rem] font-semibold text-white ring-1 ring-white/15 ring-inset transition-colors hover:bg-white/22"
                      >
                        {category.shortName}
                      </Link>
                    ))}
                    <Link
                      to={routes.categories}
                      className="rounded-full px-2.5 py-1 text-[0.74rem] font-bold text-brand-200 transition-colors hover:text-white"
                    >
                      + more
                    </Link>
                  </div>
                </div>
              </figcaption>
            </figure>

            {/* Floating path card — the signature "career progression" motif */}
            <div className="relative z-10 mx-3 mt-4 rounded-2xl border border-line bg-white/95 p-4 shadow-card-hover backdrop-blur lg:absolute lg:top-8 lg:-left-16 lg:mx-0 lg:mt-0 lg:w-[15.5rem] xl:-left-20">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-lg bg-mint-50 text-mint-600" aria-hidden="true">
                  <Route className="size-4" strokeWidth={2.2} />
                </span>
                <p className="text-[0.82rem] font-extrabold tracking-[-0.01em] text-ink-900">
                  Your assistance path
                </p>
              </div>
              <ol className="mt-3 space-y-2.5">
                {hero.journey.map((item, index) => (
                  <li key={item.step} className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "grid size-6 shrink-0 place-items-center rounded-full text-[0.66rem] font-extrabold",
                        index === hero.journey.length - 1
                          ? "bg-brand-500 text-white"
                          : "bg-brand-50 text-brand-700 ring-1 ring-brand-100 ring-inset",
                      )}
                    >
                      {item.step}
                    </span>
                    <span className="text-[0.8rem] leading-snug font-semibold text-ink-700">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ol>
              {/* Progress spine — only when the card floats over the photo (desktop) */}
              <div
                aria-hidden="true"
                className="absolute top-[4.1rem] left-[1.94rem] hidden h-[4.1rem] w-px bg-gradient-to-b from-brand-200 to-brand-500 lg:block"
              />
            </div>

            {/* Floating WhatsApp chip (only when configured) */}
            {whatsapp ? (
              <a
                href={whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute right-2 -bottom-5 z-10 hidden items-center gap-2.5 rounded-2xl border border-line bg-white/95 py-2.5 pr-4 pl-3 shadow-card-hover backdrop-blur transition-transform hover:-translate-y-0.5 sm:flex"
              >
                <span className="grid size-9 place-items-center rounded-xl bg-[#128C4A]/10 text-[#128C4A]" aria-hidden="true">
                  <MessageCircle className="size-4.5" strokeWidth={2.2} />
                </span>
                <span>
                  <span className="block text-[0.78rem] font-extrabold text-ink-900">Chat on WhatsApp</span>
                  <span className="block text-[0.7rem] text-slate-500">Ask a question before you inquire</span>
                </span>
              </a>
            ) : (
              <div className="absolute right-2 -bottom-5 z-10 hidden items-center gap-2.5 rounded-2xl border border-line bg-white/95 py-2.5 pr-4 pl-3 shadow-card-hover backdrop-blur sm:flex">
                <span className="grid size-9 place-items-center rounded-xl bg-mint-50 text-mint-600" aria-hidden="true">
                  <BadgeCheck className="size-4.5" strokeWidth={2.2} />
                </span>
                <span>
                  <span className="block text-[0.78rem] font-extrabold text-ink-900">No signup needed</span>
                  <span className="block text-[0.7rem] text-slate-500">One short inquiry form</span>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
