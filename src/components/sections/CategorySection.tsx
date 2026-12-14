import { ArrowRight, Info } from "lucide-react";
import { Link } from "react-router-dom";
import { homeContent } from "../../config/content";
import { homeFeaturedCategories } from "../../config/categories";
import { routes } from "../../config/routes";
import { CategoryCard } from "../cards/CategoryCard";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/Prose";

export function CategorySection() {
  const { categories } = homeContent;

  return (
    <section id="categories" className="relative bg-white py-20 sm:py-24" aria-labelledby="categories-heading">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={categories.eyebrow}
            title={categories.title}
            subtitle={categories.subtitle}
            align="left"
            titleId="categories-heading"
            className="max-w-xl"
          />
          <Link
            to={routes.categories}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-line-strong bg-white px-4.5 py-2.5 text-[0.86rem] font-bold text-ink-900 transition-colors hover:border-ink-900/25 hover:bg-mist-50 lg:self-auto"
          >
            View all categories
            <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {homeFeaturedCategories.map((category, index) => (
            <Reveal key={category.id} as="li" delay={(index % 4) * 60} className="h-full">
              <CategoryCard category={category} />
            </Reveal>
          ))}
        </ul>

        <p className="mt-7 flex items-start gap-2 text-[0.84rem] leading-relaxed text-slate-500">
          <Info className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden="true" />
          {categories.note}
        </p>
      </div>
    </section>
  );
}
