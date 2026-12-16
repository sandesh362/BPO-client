import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { homeContent } from "../../config/content";
import { routes } from "../../config/routes";
import { buildWhatsAppLink } from "../../lib/whatsapp";
import { WhatsAppAction } from "../ui/WhatsAppAction";

/**
 * Closing candidate CTA. Uses a warm off-white canvas with a blue-panel
 * composition (echoing the reference's bright, confident tone) and never
 * promises a job.
 */
export function CandidateCtaSection() {
  const { closingCta } = homeContent;
  const whatsapp = buildWhatsAppLink();

  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="closing-cta-heading">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-navy-900 px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          {/* Atmosphere */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(38rem 26rem at 100% 0%, rgb(49 92 245 / 0.5), transparent 60%), radial-gradient(30rem 22rem at 0% 100%, rgb(15 157 118 / 0.28), transparent 60%)",
            }}
          />
          {/* Ascending bars motif */}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 120"
            className="pointer-events-none absolute right-6 bottom-0 hidden h-36 w-56 opacity-25 lg:block"
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x={16 + i * 36}
                y={104 - (i + 1) * 18}
                width="20"
                height={(i + 1) * 18}
                rx="5"
                fill="#6E90FB"
                opacity={0.35 + i * 0.14}
              />
            ))}
            <path
              d="M14 78 L54 58 L92 64 L168 16"
              fill="none"
              stroke="#7FE0C2"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="relative max-w-2xl">
            <p className="eyebrow text-brand-300">{closingCta.eyebrow}</p>
            <h2
              id="closing-cta-heading"
              className="mt-4 text-[clamp(1.85rem,1.3rem+2.2vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-white"
            >
              {closingCta.title}
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-white/70">{closingCta.subtitle}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to={routes.inquiry}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-[0.95rem] font-bold whitespace-nowrap text-navy-900 shadow-[0_14px_30px_-14px_rgb(0_0_0/0.6)] transition-all hover:bg-brand-50 sm:h-[3.25rem] sm:px-7"
              >
                {closingCta.primaryCta}
                <ArrowRight className="size-4.5" strokeWidth={2.4} aria-hidden="true" />
              </Link>

              {whatsapp ? (
                <WhatsAppAction
                  link={whatsapp}
                  label={closingCta.whatsappCta}
                  variant="outline-light"
                  size="lg"
                />
              ) : (
                <span className="inline-flex items-center gap-2 self-start rounded-full border border-dashed border-white/30 px-4 py-2.5 text-[0.82rem] font-semibold text-white/65">
                  <MessageCircle className="size-4" aria-hidden="true" />
                  WhatsApp chat — available once the business number is configured
                </span>
              )}
            </div>

            <p className="mt-6 text-[0.8rem] leading-relaxed text-white/50">
              Sending an inquiry is free. Paid packages are optional and their scope is always
              confirmed with you first. No package guarantees a job.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
