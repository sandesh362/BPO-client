import { CalendarCheck2, ClipboardPenLine, ListFilter, ShieldCheck } from "lucide-react";
import { homeContent } from "../../config/content";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/Prose";
import { cn } from "../../lib/utils";

const stepIcons = [ClipboardPenLine, ListFilter, CalendarCheck2] as const;

/**
 * Three-step process on a dark navy canvas with a connecting progress spine —
 * the signature "career progression" visual, kept restrained and readable.
 */
export function HowItWorksSection() {
  const { howItWorks } = homeContent;

  return (
    <section
      id="how-it-works"
      className="bg-navy-atmosphere relative overflow-hidden py-20 text-white sm:py-28"
      aria-labelledby="how-it-works-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 50% 0%, black, transparent 75%)",
        }}
      />
      <div className="container-page relative">
        <SectionHeading
          eyebrow={howItWorks.eyebrow}
          title={howItWorks.title}
          subtitle={howItWorks.subtitle}
          tone="dark"
          titleId="how-it-works-heading"
        />

        <ol className="relative mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {/* Horizontal progress spine on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-[3.6rem] right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-brand-400/20 via-brand-300/70 to-mint-500/70 lg:block"
          />
          {howItWorks.steps.map((step, index) => {
            const Icon = stepIcons[index] ?? ClipboardPenLine;
            const isLast = index === howItWorks.steps.length - 1;
            return (
              <Reveal key={step.number} as="li" delay={index * 120} className="relative">
                <div className="flex h-full flex-col rounded-3xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.09] sm:p-7">
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "grid size-12 place-items-center rounded-2xl ring-1 ring-inset",
                        isLast
                          ? "bg-mint-500/15 text-mint-100 ring-mint-500/40"
                          : "bg-brand-500/20 text-brand-200 ring-brand-400/35",
                      )}
                    >
                      <Icon className="size-5.5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span
                      className={cn(
                        "text-[0.78rem] font-extrabold tracking-[0.16em]",
                        isLast ? "text-mint-300" : "text-brand-300",
                      )}
                    >
                      STEP {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[1.22rem] leading-snug font-extrabold tracking-[-0.015em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[0.93rem] leading-relaxed text-white/70">{step.description}</p>

                  <p className="mt-5 inline-flex items-center gap-2 border-t border-white/10 pt-4 text-[0.8rem] font-semibold text-white/55">
                    <span
                      aria-hidden="true"
                      className={cn("size-1.5 rounded-full", isLast ? "bg-mint-400" : "bg-brand-300")}
                    />
                    {step.detail}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <p className="mx-auto mt-9 flex max-w-2xl items-start justify-center gap-2 text-center text-[0.85rem] leading-relaxed text-white/60">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-mint-300" aria-hidden="true" />
          <span>{howItWorks.disclaimer}</span>
        </p>
      </div>
    </section>
  );
}
