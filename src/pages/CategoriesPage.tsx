import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { Link } from "react-router-dom";
import { categoriesPageContent } from "../config/content";
import { categoryGroups, getCategoriesByGroup, jobCategories } from "../config/categories";
import { routeMeta, routes } from "../config/routes";
import { useSeo } from "../hooks/useSeo";
import { PageHeader } from "../components/ui/Prose";
import { CategoryCard } from "../components/cards/CategoryCard";
import { Reveal } from "../components/ui/Reveal";
import { Callout } from "../components/ui/Callout";

export function CategoriesPage() {
  const meta = routeMeta.categories;
  useSeo({ title: meta.title, description: meta.description, path: meta.path });

  return (
    <>
      <PageHeader
        eyebrow={categoriesPageContent.eyebrow}
        title={categoriesPageContent.title}
        lead={categoriesPageContent.subtitle}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <nav aria-label="Category groups">
            <ul className="flex flex-wrap gap-2">
              {categoryGroups.map((group) => (
                <li key={group.id}>
                  <a
                    href={`#${group.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-white px-3.5 py-2 text-[0.82rem] font-bold text-ink-900 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                  >
                    {group.title}
                    <span className="rounded-full bg-mist-100 px-1.5 py-0.5 text-[0.68rem] font-extrabold text-slate-500">
                      {getCategoriesByGroup(group.id).length}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </PageHeader>

      <div className="bg-white py-12 sm:py-16">
        <div className="container-page space-y-16 sm:space-y-20">
          {categoryGroups.map((group, groupIndex) => {
            const categories = getCategoriesByGroup(group.id);
            return (
              <section
                key={group.id}
                id={group.id}
                aria-labelledby={`${group.id}-heading`}
                className="scroll-mt-28"
              >
                <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
                  <div className="max-w-2xl">
                    <p className="eyebrow text-brand-600">
                      Group {String(groupIndex + 1).padStart(2, "0")} · {categories.length} categories
                    </p>
                    <h2
                      id={`${group.id}-heading`}
                      className="mt-2.5 text-h2 font-extrabold text-ink-900"
                    >
                      {group.title}
                    </h2>
                    <p className="mt-3 text-[0.98rem] leading-relaxed text-slate-500">
                      {group.description}
                    </p>
                  </div>
                  <Link
                    to={`${routes.inquiry}?category=${encodeURIComponent(categories[0]?.id ?? "")}`}
                    className="inline-flex shrink-0 items-center gap-1.5 self-start text-[0.88rem] font-bold text-brand-600 transition-colors hover:text-brand-700 sm:self-auto"
                  >
                    Enquire about a role
                    <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden="true" />
                  </Link>
                </div>

                <ul className="mt-7 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                  {categories.map((category, index) => (
                    <Reveal key={category.id} as="li" delay={(index % 3) * 70} className="h-full">
                      <div id={category.id} className="h-full scroll-mt-28">
                        <CategoryCard category={category} variant="full" className="h-full" />
                      </div>
                    </Reveal>
                  ))}
                </ul>
              </section>
            );
          })}

          <div className="grid gap-5 lg:grid-cols-2">
            <Callout tone="info" className="p-5">
              <p className="font-bold text-ink-900">Not sure which category fits you?</p>
              <p className="mt-1 text-slate-500">
                Choose “{jobCategories.length ? "Not sure yet — help me choose" : ""}” in the inquiry
                form and describe your background — the team will suggest the closest fit.
              </p>
            </Callout>
            <div className="rounded-2xl border border-line bg-mist-50 p-5">
              <p className="flex items-start gap-2.5 text-[0.9rem] leading-relaxed text-slate-500">
                <Info className="mt-0.5 size-4.5 shrink-0 text-slate-400" aria-hidden="true" />
                <span>{categoriesPageContent.note}</span>
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  to={routes.inquiry}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-brand-500 px-4.5 text-[0.86rem] font-bold text-white transition-colors hover:bg-brand-600"
                >
                  Start an inquiry
                  <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden="true" />
                </Link>
                <Link
                  to={routes.packages}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong bg-white px-4.5 text-[0.86rem] font-bold text-ink-900 transition-colors hover:bg-mist-50"
                >
                  <CheckCircle2 className="size-4 text-mint-600" aria-hidden="true" />
                  View packages
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
