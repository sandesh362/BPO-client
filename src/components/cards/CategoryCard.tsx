import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";
import { routes } from "../../config/routes";
import { homeContent } from "../../config/content";
import { buildPath } from "../../lib/utils";
import type { JobCategory } from "../../types";

interface CategoryCardProps {
  category: JobCategory;
  /** "home" gives a compact card; "full" adds typical work points (categories page). */
  variant?: "home" | "full";
  className?: string;
}

/**
 * Job category card. Links straight to the inquiry form with the category
 * preselected (no dead-end cards, no fake vacancy counts).
 */
export function CategoryCard({ category, variant = "home", className }: CategoryCardProps) {
  const href = buildPath(routes.inquiry, { category: category.id });
  const Icon = category.icon;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-card transition-all duration-300 ease-out hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover sm:p-6",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 ring-inset transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white group-hover:ring-brand-500">
          <Icon className="size-[1.35rem]" strokeWidth={1.9} aria-hidden="true" />
        </span>
        <span
          aria-hidden="true"
          className="grid size-8 place-items-center rounded-full border border-line text-slate-400 transition-all duration-300 group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white"
        >
          <ArrowUpRight className="size-4" strokeWidth={2.2} />
        </span>
      </div>

      <h3 className="mt-4 text-[1.06rem] leading-snug font-extrabold tracking-[-0.01em] text-ink-900">
        {category.name}
      </h3>
      <p className="mt-2 text-[0.9rem] leading-relaxed text-slate-500">
        {variant === "full" ? category.description : category.summary}
      </p>

      {variant === "full" ? (
        <ul className="mt-4 space-y-1.5">
          {category.typicalWork.map((item) => (
            <li key={item} className="flex items-start gap-2 text-[0.86rem] leading-snug text-ink-700">
              <span aria-hidden="true" className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-mint-500" />
              {item}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto pt-5">
        {/* Stretched link: the whole card is clickable, one accessible name. */}
        <Link
          to={href}
          className="inline-flex items-center gap-1.5 text-[0.86rem] font-bold text-brand-600 transition-colors after:absolute after:inset-0 after:rounded-2xl hover:text-brand-700"
        >
          {homeContent.categories.cardCta}
          <span className="sr-only"> for {category.name}</span>
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.4} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
