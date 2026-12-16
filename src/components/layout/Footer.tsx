import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { Logo } from "../ui/Logo";
import { SmartLink } from "../ui/SmartLink";
import { PlaceholderChip } from "../ui/PlaceholderChip";
import { footerLinks } from "../../config/navigation";
import { routes } from "../../config/routes";
import { siteConfig } from "../../config/site";
import { jobCategories } from "../../config/categories";
import { currentYear } from "../../lib/utils";
import { buildWhatsAppLink, formatWhatsAppDisplay } from "../../lib/whatsapp";
import { formatPhoneDisplay } from "../../hooks/useContact";

function ContactLine({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-2.5">
      <span className="mt-0.5 text-brand-300" aria-hidden="true">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-[0.72rem] font-bold tracking-[0.12em] text-white/50 uppercase">
          {label}
        </span>
        <span className="mt-0.5 block text-[0.9rem] text-white/85">{children}</span>
      </span>
    </li>
  );
}

export function Footer() {
  const year = currentYear();
  const email = siteConfig.contact.email;
  const phone = siteConfig.contact.phone;
  const whatsapp = buildWhatsAppLink();
  const hasPlaceholders = !email || !phone || !whatsapp;
  // Show a compact category list in the footer (first 8) linking to the categories page.
  const footerCategories = jobCategories.slice(0, 8);

  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-page pt-16 pb-10 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand + contact */}
          <div className="lg:col-span-4">
            <Link to={routes.home} className="inline-block rounded-lg" aria-label={`${siteConfig.brand.name} — home`}>
              <Logo onDark />
            </Link>
            <p className="mt-4 max-w-sm text-[0.92rem] leading-relaxed text-white/65">
              {siteConfig.brand.description}
            </p>

            <ul className="mt-7 space-y-4">
              <ContactLine icon={<MessageCircle className="size-4" />} label="WhatsApp Business">
                {whatsapp ? (
                  <a
                    href={whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
                  >
                    {formatWhatsAppDisplay(siteConfig.contact.whatsappNumber)}
                  </a>
                ) : (
                  <PlaceholderChip className="border-white/30 bg-white/5 text-white/65">
                    Number not configured yet
                  </PlaceholderChip>
                )}
              </ContactLine>
              <ContactLine icon={<Mail className="size-4" />} label="Business email">
                {email ? (
                  <a
                    href={`mailto:${email}`}
                    className="break-all text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
                  >
                    {email}
                  </a>
                ) : (
                  <PlaceholderChip className="border-white/30 bg-white/5 text-white/65">
                    Email not configured yet
                  </PlaceholderChip>
                )}
              </ContactLine>
              <ContactLine icon={<Phone className="size-4" />} label="Business phone">
                {phone ? (
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                    className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
                  >
                    {formatPhoneDisplay(phone)}
                  </a>
                ) : (
                  <PlaceholderChip className="border-white/30 bg-white/5 text-white/65">
                    Phone not configured yet
                  </PlaceholderChip>
                )}
              </ContactLine>
            </ul>
          </div>

          {/* Link columns */}
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4 lg:gap-8">
            <nav aria-label="Explore">
              <h2 className="text-[0.78rem] font-bold tracking-[0.14em] text-white/50 uppercase">Explore</h2>
              <ul className="mt-4 space-y-2.5">
                {footerLinks.explore.map((link) => (
                  <li key={link.label}>
                    <SmartLink
                      to={link.to}
                      className="text-[0.9rem] text-white/75 transition-colors hover:text-white"
                    >
                      {link.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="BPO job categories">
              <h2 className="text-[0.78rem] font-bold tracking-[0.14em] text-white/50 uppercase">
                Job categories
              </h2>
              <ul className="mt-4 space-y-2.5">
                {footerCategories.map((category) => (
                  <li key={category.id}>
                    <Link
                      to={`${routes.categories}#${category.id}`}
                      className="text-[0.9rem] text-white/75 transition-colors hover:text-white"
                    >
                      {category.shortName}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to={routes.categories}
                    className="inline-flex items-center gap-1 text-[0.9rem] font-semibold text-brand-300 transition-colors hover:text-white"
                  >
                    View all categories
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Packages">
              <h2 className="text-[0.78rem] font-bold tracking-[0.14em] text-white/50 uppercase">Packages</h2>
              <ul className="mt-4 space-y-2.5">
                {footerLinks.packages.map((link) => (
                  <li key={link.label}>
                    <SmartLink
                      to={link.to}
                      className="text-[0.9rem] text-white/75 transition-colors hover:text-white"
                    >
                      {link.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Legal">
              <h2 className="text-[0.78rem] font-bold tracking-[0.14em] text-white/50 uppercase">Legal</h2>
              <ul className="mt-4 space-y-2.5">
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[0.9rem] text-white/75 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {hasPlaceholders ? (
                <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-[0.8rem] leading-relaxed text-white/60">
                  Business details shown as “not configured yet” are placeholders pending owner
                  confirmation.
                </div>
              ) : null}
            </nav>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[0.82rem] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.brand.name}. All rights reserved.
          </p>
          <p className="max-w-xl sm:text-right">
            Job assistance and interview coordination only — no package guarantees employment or
            selection.
          </p>
        </div>
      </div>
    </footer>
  );
}
