/**
 * @fileoverview Home page — Public V2 section composition.
 */

import type { Metadata } from "next";
import dynamic from "next/dynamic";
import SiteChrome from "@/components/layout/SiteChrome";
import Hero from "@/components/Hero";
import VerifiedMetrics from "@/components/home/VerifiedMetrics";
import EcosystemCards from "@/components/home/EcosystemCards";
import ProductPortfolioGrid from "@/components/home/ProductPortfolioGrid";
import FuturePlansPreview from "@/components/home/FuturePlansPreview";
import AboutStatsTech from "@/components/sections/AboutStatsTech";
import Education from "@/components/Education";
import CTABar from "@/components/CTABar";
import SectionReveal from "@/components/cinematic/SectionReveal";
import SectionErrorBoundary from "@/components/SectionErrorBoundary";
import TechnologySystemSkeleton from "@/components/skeletons/TechnologySystemSkeleton";
import ExperienceSkeleton from "@/components/skeletons/ExperienceSkeleton";
import { SITE_DESCRIPTION, buildPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

const TechnologySystem = dynamic(
  () => import("@/components/sections/TechnologySystem"),
  { loading: () => <TechnologySystemSkeleton /> },
);
const Experience = dynamic(() => import("@/components/Experience"), {
  loading: () => <ExperienceSkeleton />,
});
const VisionTimeline = dynamic(() => import("@/components/home/VisionTimeline"));

export const metadata: Metadata = buildPageMetadata({
  title: SITE.title,
  description: SITE_DESCRIPTION,
  path: "/",
});

export default function Home() {
  return (
    <SiteChrome>
      <main
        id="main-content"
        tabIndex={-1}
        className="flex w-full flex-col items-center outline-none"
      >
        <Hero />
        <SectionReveal delay={0.02}>
          <VerifiedMetrics />
        </SectionReveal>
        <SectionReveal delay={0.03}>
          <AboutStatsTech />
        </SectionReveal>
        <SectionReveal delay={0.04}>
          <EcosystemCards />
        </SectionReveal>
        <SectionReveal delay={0.05}>
          <SectionErrorBoundary sectionLabel="Product portfolio">
            <ProductPortfolioGrid />
          </SectionErrorBoundary>
        </SectionReveal>
        <SectionReveal delay={0.06}>
          <FuturePlansPreview />
        </SectionReveal>
        <SectionReveal delay={0.07}>
          <VisionTimeline />
        </SectionReveal>
        <SectionReveal delay={0.08}>
          <SectionErrorBoundary sectionLabel="Experience">
            <Experience />
          </SectionErrorBoundary>
        </SectionReveal>
        <SectionReveal delay={0.09}>
          <Education />
        </SectionReveal>
        <SectionReveal delay={0.1}>
          <SectionErrorBoundary sectionLabel="Technology Stack">
            <TechnologySystem />
          </SectionErrorBoundary>
        </SectionReveal>
        <SectionReveal delay={0.12}>
          <CTABar />
        </SectionReveal>
      </main>
    </SiteChrome>
  );
}
