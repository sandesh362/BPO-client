import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, ClipboardList, MessageCircle, ShieldCheck } from "lucide-react";
import { inquiryPageContent } from "../config/content";
import { jobCategories, getCategoryById, unsureCategoryOption } from "../config/categories";
import { getPackageById, packages } from "../config/packages";
import { experienceOptions } from "../config/inquiry";
import { routeMeta, routes } from "../config/routes";
import { useSeo } from "../hooks/useSeo";
import { PageHeader } from "../components/ui/Prose";
import { InquiryForm } from "../components/forms/InquiryForm";
import type { InquiryFormValues } from "../lib/validation";
import { buildWhatsAppLink } from "../lib/whatsapp";
import { WhatsAppAction } from "../components/ui/WhatsAppAction";
import { Link } from "react-router-dom";

/**
 * Reads the ?category= & ?package= query params (set by the category cards and
 * package CTAs) and maps them to valid form values. Invalid values are ignored
 * so a hand-edited URL can never prefill nonsense.
 */
function usePrefill(): Partial<InquiryFormValues> {
  const [params] = useSearchParams();
  return useMemo(() => {
    const values: Partial<InquiryFormValues> = {};
    const category = params.get("category");
    if (category) {
      const valid =
        category === unsureCategoryOption.id || jobCategories.some((c) => c.id === category);
      if (valid) values.categoryId = category;
    }
    const pkg = params.get("package");
    if (pkg && packages.some((p) => p.id === pkg)) {
      values.packageId = pkg;
    }
    const experience = params.get("experience");
    if (experience && experienceOptions.some((e) => e.value === experience)) {
      values.experience = experience as InquiryFormValues["experience"];
    }
    return values;
  }, [params]);
}

function PrefillChips({ prefill }: { prefill: Partial<InquiryFormValues> }) {
  const parts: string[] = [];
  if (prefill.categoryId) {
    const category =
      prefill.categoryId === unsureCategoryOption.id
        ? { name: unsureCategoryOption.label }
        : getCategoryById(prefill.categoryId);
    if (category) parts.push(`Category: ${category.name}`);
  }
  if (prefill.packageId) {
    const pkg = getPackageById(prefill.packageId);
    if (pkg) parts.push(`Package: ${pkg.name}`);
  }
  if (parts.length === 0) return null;
  return (
    <p className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-[0.82rem] font-semibold text-brand-700">
      <CheckCircle2 className="size-4" aria-hidden="true" />
      Prefilled from your selection — {parts.join(" · ")}. You can change it below.
    </p>
  );
}

export function InquiryPage() {
  const prefill = usePrefill();
  const meta = routeMeta.inquiry;
  const whatsapp = buildWhatsAppLink();

  useSeo({
    title: meta.title,
    description: meta.description,
    path: meta.path,
  });

  return (
    <>
      <PageHeader
        eyebrow={inquiryPageContent.eyebrow}
        title={inquiryPageContent.title}
        lead={inquiryPageContent.subtitle}
      >
        <PrefillChips prefill={prefill} />
      </PageHeader>

      <section className="bg-white py-12 sm:py-16" aria-label="Candidate inquiry form">
        <div className="container-page grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Form card */}
          <div className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8 lg:col-span-8 lg:p-10">
            <InquiryForm initialValues={prefill} />
          </div>

          {/* Aside */}
          <aside className="space-y-5 lg:sticky lg:top-28 lg:col-span-4" aria-label="What happens next">
            <div className="rounded-3xl border border-line bg-mist-50 p-6">
              <span
                className="grid size-10 place-items-center rounded-xl bg-white text-brand-600 ring-1 ring-line"
                aria-hidden="true"
              >
                <ClipboardList className="size-5" strokeWidth={2} />
              </span>
              <h2 className="mt-4 text-[1.08rem] font-extrabold tracking-[-0.01em] text-ink-900">
                {inquiryPageContent.asideTitle}
              </h2>
              <ol className="mt-4 space-y-3.5">
                {inquiryPageContent.asideSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-ink-700">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-[0.7rem] font-extrabold text-brand-700 ring-1 ring-brand-100 ring-inset">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 flex items-start gap-2 border-t border-line pt-4 text-[0.83rem] leading-relaxed text-slate-500">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-mint-600" aria-hidden="true" />
                {inquiryPageContent.asideNote}
              </p>
            </div>

            <div className="rounded-3xl border border-line bg-white p-6">
              <h2 className="text-[0.95rem] font-extrabold text-ink-900">Prefer to chat first?</h2>
              <p className="mt-1.5 text-[0.86rem] leading-relaxed text-slate-500">
                Ask a quick question before sharing your details — no obligation.
              </p>
              <div className="mt-4">
                {whatsapp ? (
                  <WhatsAppAction link={whatsapp} size="md" showUnconfiguredNote={false} className="w-full" />
                ) : (
                  <p className="rounded-xl border border-dashed border-slate-300 bg-mist-50 px-3.5 py-3 text-[0.82rem] leading-relaxed text-slate-500">
                    <MessageCircle className="mr-1.5 inline size-4 align-[-3px]" aria-hidden="true" />
                    WhatsApp chat becomes available here once the business number is configured.
                  </p>
                )}
              </div>
              <p className="mt-4 text-[0.82rem] leading-relaxed text-slate-500">
                Questions about a package? See the{" "}
                <Link to={routes.packages} className="text-link">
                  packages page
                </Link>{" "}
                or the{" "}
                <Link to={routes.help} className="text-link">
                  Help Center
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
