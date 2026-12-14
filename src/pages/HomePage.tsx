import { routeMeta } from "../config/routes";
import { useSeo } from "../hooks/useSeo";
import { HeroSection } from "../components/sections/HeroSection";
import { CategorySection } from "../components/sections/CategorySection";
import { HowItWorksSection } from "../components/sections/HowItWorksSection";
import { PackagesPreviewSection } from "../components/sections/PackagesPreviewSection";
import { WhyChooseUsSection } from "../components/sections/WhyChooseUsSection";
import { CandidateCtaSection } from "../components/sections/CandidateCtaSection";
import { absoluteUrl } from "../lib/seo";
import { siteConfig } from "../config/site";

export function HomePage() {
  const meta = routeMeta.home;
  useSeo({
    title: meta.title,
    description: meta.description,
    path: meta.path,
    // Only Organization/WebSite data — no fake jobs, ratings, reviews or employers.
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: siteConfig.brand.name,
        url: absoluteUrl("/"),
        description: meta.description,
        inLanguage: "en-IN",
      },
    ],
  });

  return (
    <>
      <HeroSection />
      <CategorySection />
      <HowItWorksSection />
      <PackagesPreviewSection />
      <WhyChooseUsSection />
      <CandidateCtaSection />
    </>
  );
}
