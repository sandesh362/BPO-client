import { ArrowRight, Clock, ClipboardPenLine, Mail, MessageCircle, Phone, Send, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { helpPageContent } from "../config/content";
import { generalFaqs } from "../config/faqs";
import { packageFaqs } from "../config/packages";
import { routeMeta, routes } from "../config/routes";
import { siteConfig } from "../config/site";
import { useSeo } from "../hooks/useSeo";
import { PageHeader, SectionHeading } from "../components/ui/Prose";
import { Accordion } from "../components/ui/Accordion";
import { PlaceholderChip } from "../components/ui/PlaceholderChip";
import { Reveal } from "../components/ui/Reveal";
import { formatPhoneDisplay } from "../hooks/useContact";
import { buildWhatsAppLink, formatWhatsAppDisplay } from "../lib/whatsapp";

function ContactCard({
  icon,
  title,
  description,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-card">
      <span
        className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 ring-inset"
        aria-hidden="true"
      >
        {icon}
      </span>
      <h3 className="mt-4 text-[1.05rem] font-extrabold tracking-[-0.01em] text-ink-900">{title}</h3>
      <p className="mt-1.5 text-[0.88rem] leading-relaxed text-slate-500">{description}</p>
      <div className="mt-auto pt-5">{children}</div>
    </div>
  );
}

export function HelpCenterPage() {
  const meta = routeMeta.help;
  const { contact } = siteConfig;
  const whatsapp = buildWhatsAppLink();
  const email = contact.email || null;
  const phone = contact.phone || null;
  const hours = contact.hours || null;
  const responseTime = contact.responseTime || null;
  const hasUnconfigured = !whatsapp || !email || !phone || !hours || !responseTime;

  useSeo({
    title: meta.title,
    description: meta.description,
    path: meta.path,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [...generalFaqs, ...packageFaqs].map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  });

  return (
    <>
      <PageHeader eyebrow={helpPageContent.eyebrow} title={helpPageContent.title} lead={helpPageContent.subtitle} />

      {/* Contact options */}
      <section className="bg-white py-14 sm:py-18" aria-labelledby="contact-options-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow="Reach the team"
            title={helpPageContent.contactTitle}
            subtitle={
              hasUnconfigured
                ? helpPageContent.contactSubtitle
                : "Reach the team through whichever option suits you best."
            }
            align="left"
            titleId="contact-options-heading"
          />

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            <Reveal className="h-full">
              <ContactCard
                icon={<ClipboardPenLine className="size-5" strokeWidth={2} />}
                title="Candidate inquiry"
                description="The most complete way to reach us — share your preferences and the team will contact you."
              >
                <Link
                  to={routes.inquiry}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-brand-500 px-4.5 text-[0.86rem] font-bold text-white transition-colors hover:bg-brand-600"
                >
                  Open inquiry form
                  <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden="true" />
                </Link>
              </ContactCard>
            </Reveal>

            <Reveal className="h-full" delay={70}>
              <ContactCard
                icon={<MessageCircle className="size-5" strokeWidth={2} />}
                title="WhatsApp Business"
                description="Quick questions before you inquire — click-to-chat opens with a ready message."
              >
                {whatsapp ? (
                  <>
                    <a
                      href={whatsapp.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-[#128C4A] px-4.5 text-[0.86rem] font-bold text-white transition-colors hover:bg-[#0f7a40]"
                    >
                      <MessageCircle className="size-4" aria-hidden="true" />
                      Chat on WhatsApp
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <p className="mt-3 text-[0.82rem] font-semibold text-ink-700">
                      {formatWhatsAppDisplay(siteConfig.contact.whatsappNumber)}
                    </p>
                  </>
                ) : (
                  <PlaceholderChip>WhatsApp number not configured yet</PlaceholderChip>
                )}
              </ContactCard>
            </Reveal>

            <Reveal className="h-full" delay={140}>
              <ContactCard
                icon={<Mail className="size-5" strokeWidth={2} />}
                title="Business email"
                description="Prefer email? Write to us and the team will reply from the official address."
              >
                {email ? (
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong bg-white px-4.5 text-[0.86rem] font-bold text-ink-900 transition-colors hover:bg-mist-50"
                  >
                    <Mail className="size-4" aria-hidden="true" />
                    <span className="break-all">{email}</span>
                  </a>
                ) : (
                  <PlaceholderChip>Business email not configured yet</PlaceholderChip>
                )}
              </ContactCard>
            </Reveal>

            <Reveal className="h-full" delay={210}>
              <ContactCard
                icon={<Phone className="size-5" strokeWidth={2} />}
                title="Business phone"
                description="Call the team during business hours once the contact number is confirmed."
              >
                {phone ? (
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong bg-white px-4.5 text-[0.86rem] font-bold text-ink-900 transition-colors hover:bg-mist-50"
                  >
                    <Phone className="size-4" aria-hidden="true" />
                    {formatPhoneDisplay(phone)}
                  </a>
                ) : (
                  <PlaceholderChip>Business phone not configured yet</PlaceholderChip>
                )}
              </ContactCard>
            </Reveal>
          </div>

          <div className="mt-5 flex flex-wrap gap-3 text-[0.84rem] text-slate-500">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-mist-50 px-3.5 py-2">
              <Clock className="size-4 text-slate-400" aria-hidden="true" />
              Support hours:{" "}
              {hours ? (
                <strong className="font-semibold text-ink-900">{hours}</strong>
              ) : (
                <PlaceholderChip>Not confirmed yet</PlaceholderChip>
              )}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-mist-50 px-3.5 py-2">
              <Send className="size-4 text-slate-400" aria-hidden="true" />
              Response time:{" "}
              {responseTime ? (
                <strong className="font-semibold text-ink-900">{responseTime}</strong>
              ) : (
                <PlaceholderChip>Not confirmed yet</PlaceholderChip>
              )}
            </span>
          </div>
        </div>
      </section>

      {/* Request guide */}
      <section className="border-y border-line bg-mist-50 py-14 sm:py-18" aria-labelledby="guide-heading">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Getting started"
              title={helpPageContent.guideTitle}
              subtitle="A short guide to requesting BPO job assistance."
              align="left"
              titleId="guide-heading"
            />
          </div>
          <ol className="grid gap-4 sm:grid-cols-3 lg:col-span-8 lg:gap-5">
            {helpPageContent.guideSteps.map((step, index) => (
              <Reveal key={step.title} as="li" delay={index * 80} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-card">
                  <span className="grid size-9 place-items-center rounded-xl bg-navy-900 text-[0.82rem] font-extrabold text-white">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 text-[1rem] font-extrabold tracking-[-0.01em] text-ink-900">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[0.88rem] leading-relaxed text-slate-500">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white py-14 sm:py-18" aria-labelledby="faq-heading">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Help Center"
              title={helpPageContent.faqTitle}
              subtitle="Service scope, the assistance process, packages and privacy — answered plainly."
              align="left"
              titleId="faq-heading"
            />
            <p className="mt-6 flex items-start gap-2 rounded-2xl border border-mint-100 bg-mint-50/60 px-4 py-3.5 text-[0.85rem] leading-relaxed text-ink-700">
              <ShieldCheck className="mt-0.5 size-4.5 shrink-0 text-mint-600" aria-hidden="true" />
              <span>
                Can't find what you need? Send an inquiry — there is no charge for asking.
              </span>
            </p>
          </div>
          <div className="space-y-8 lg:col-span-8">
            <div>
              <h3 className="mb-3 text-[0.78rem] font-bold tracking-[0.14em] text-slate-400 uppercase">
                About the service
              </h3>
              <Accordion items={generalFaqs} allowMultiple />
            </div>
            <div>
              <h3 className="mb-3 text-[0.78rem] font-bold tracking-[0.14em] text-slate-400 uppercase">
                Packages
              </h3>
              <Accordion items={packageFaqs} allowMultiple />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
