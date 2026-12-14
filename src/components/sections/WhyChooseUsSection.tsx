import {
  BadgeIndianRupee,
  CalendarClock,
  FileText,
  GraduationCap,
  Headset,
  ListTodo,
  Target,
  type LucideIcon,
} from "lucide-react";
import { homeContent } from "../../config/content";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/Prose";
import careerGuidanceImg from "../../assets/images/career-guidance-1080.webp";
import careerGuidanceImgSm from "../../assets/images/career-guidance-640.webp";

const benefitIcons: Record<string, LucideIcon> = {
  "bpo-focused": Headset,
  "role-matching": Target,
  "freshers-experienced": GraduationCap,
  "interview-coordination": CalendarClock,
  whatsapp: ListTodo,
  "clear-packages": BadgeIndianRupee,
  "simple-inquiry": FileText,
};

/**
 * Why Choose Us — asymmetric editorial layout: an image-led left column with
 * a benefits checklist beside it. Content stays strictly honest (no invented
 * credentials, no statistics).
 */
export function WhyChooseUsSection() {
  const { whyChooseUs } = homeContent;

  return (
    <section className="bg-white py-20 sm:py-28" aria-labelledby="why-choose-us-heading">
      <div className="container-page grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Visual column */}
        <div className="relative lg:sticky lg:top-28 lg:col-span-5">
          <figure className="relative overflow-hidden rounded-[2rem] border border-line shadow-card">
            <img
              src={careerGuidanceImg}
              srcSet={`${careerGuidanceImgSm} 640w, ${careerGuidanceImg} 1080w`}
              sizes="(min-width: 1024px) 34rem, 92vw"
              width={1080}
              height={725}
              alt="A career advisor and a candidate talking through opportunities together at a bright office table"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>

          <div className="relative z-10 mx-4 -mt-8 rounded-2xl border border-line bg-white p-5 shadow-card-hover sm:mx-8">
            <p className="eyebrow text-mint-600">What you can expect</p>
            <p className="mt-2 text-[0.95rem] leading-relaxed font-semibold text-ink-900">
              “Clear information about the process, honest expectations about outcomes, and a
              single point of contact from inquiry to interview.”
            </p>
            <p className="mt-2 text-[0.8rem] text-slate-500">
              How we describe our service — not a candidate testimonial.
            </p>
          </div>
        </div>

        {/* Benefits column */}
        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow={whyChooseUs.eyebrow}
            title={whyChooseUs.title}
            subtitle={whyChooseUs.subtitle}
            align="left"
            titleId="why-choose-us-heading"
          />

          <ul className="mt-9 grid gap-x-8 gap-y-0 divide-y divide-line sm:grid-cols-2 sm:divide-y-0">
            {whyChooseUs.benefits.map((benefit, index) => {
              const Icon = benefitIcons[benefit.id] ?? ListTodo;
              return (
                <Reveal key={benefit.id} as="li" delay={(index % 2) * 70} className="py-5 sm:border-t sm:border-line">
                  <div className="flex items-start gap-3.5">
                    <span
                      className="grid size-10 shrink-0 place-items-center rounded-xl bg-mist-50 text-brand-600 ring-1 ring-line ring-inset"
                      aria-hidden="true"
                    >
                      <Icon className="size-[1.15rem]" strokeWidth={2} />
                    </span>
                    <div>
                      <h3 className="text-[1rem] leading-snug font-extrabold tracking-[-0.01em] text-ink-900">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-[0.88rem] leading-relaxed text-slate-500">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
