import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { routes } from "./config/routes";
import { HomePage } from "./pages/HomePage";

/* Inner pages are code-split so the home page ships the smallest critical payload. */
const CategoriesPage = lazy(() => import("./pages/CategoriesPage").then((m) => ({ default: m.CategoriesPage })));
const PackagesPage = lazy(() => import("./pages/PackagesPage").then((m) => ({ default: m.PackagesPage })));
const InquiryPage = lazy(() => import("./pages/InquiryPage").then((m) => ({ default: m.InquiryPage })));
const HelpCenterPage = lazy(() => import("./pages/HelpCenterPage").then((m) => ({ default: m.HelpCenterPage })));
const AboutPage = lazy(() => import("./pages/AboutPage").then((m) => ({ default: m.AboutPage })));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage").then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsPage = lazy(() => import("./pages/TermsPage").then((m) => ({ default: m.TermsPage })));
const RefundPolicyPage = lazy(() => import("./pages/RefundPolicyPage").then((m) => ({ default: m.RefundPolicyPage })));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })));

function RouteFallback() {
  return (
    <div className="container-page flex min-h-[50vh] items-center justify-center" role="status" aria-live="polite">
      <span className="flex items-center gap-2.5 text-[0.9rem] font-semibold text-slate-500">
        <span
          aria-hidden="true"
          className="size-4.5 animate-spin rounded-full border-2 border-line-strong border-t-brand-500"
        />
        Loading…
      </span>
    </div>
  );
}

export function App() {
  return (
    <Layout>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path={routes.home} element={<HomePage />} />
          <Route path={routes.categories} element={<CategoriesPage />} />
          <Route path={routes.packages} element={<PackagesPage />} />
          <Route path={routes.inquiry} element={<InquiryPage />} />
          <Route path={routes.help} element={<HelpCenterPage />} />
          <Route path={routes.about} element={<AboutPage />} />
          <Route path={routes.privacy} element={<PrivacyPolicyPage />} />
          <Route path={routes.terms} element={<TermsPage />} />
          <Route path={routes.refund} element={<RefundPolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}
