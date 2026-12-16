import { ArrowLeft, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { useSeo } from "../hooks/useSeo";
import { routes } from "../config/routes";
import { Button } from "../components/ui/Button";

export function NotFoundPage() {
  useSeo({
    title: "Page not found",
    description: "The page you were looking for could not be found.",
    path: "/404",
    indexable: false,
  });

  return (
    <section className="hero-canvas flex min-h-[70vh] items-center py-20">
      <div className="container-narrow text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-white text-brand-600 shadow-card" aria-hidden="true">
          <Compass className="size-7" strokeWidth={1.8} />
        </span>
        <p className="eyebrow mt-6 justify-center text-brand-600">Error 404</p>
        <h1 className="mt-3 text-h2 font-extrabold text-ink-900">This page could not be found.</h1>
        <p className="mx-auto mt-4 max-w-md text-[1rem] leading-relaxed text-slate-500">
          The link may be outdated, or the page may have moved. Let's get you back on track.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button to={routes.home} variant="primary" size="md">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Button>
          <Button to={routes.inquiry} variant="secondary" size="md">
            Get Job Assistance
          </Button>
        </div>
        <nav aria-label="Helpful links" className="mt-10">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[0.88rem] font-semibold text-slate-500">
            <li>
              <Link to={routes.categories} className="hover:text-ink-900">
                Job Categories
              </Link>
            </li>
            <li>
              <Link to={routes.packages} className="hover:text-ink-900">
                Packages
              </Link>
            </li>
            <li>
              <Link to={routes.help} className="hover:text-ink-900">
                Help Center
              </Link>
            </li>
            <li>
              <Link to={routes.about} className="hover:text-ink-900">
                About Us
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
}
