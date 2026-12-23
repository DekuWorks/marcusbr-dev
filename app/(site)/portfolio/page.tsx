import type { Metadata } from "next";
import SiteChrome from "@/components/layout/SiteChrome";
import InnerPage from "@/components/layout/InnerPage";
import PortfolioExplorer from "@/components/portfolio/PortfolioExplorer";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio",
  description:
    "Public product portfolio for Marcus Brown, including kept DekuWorks and client projects.",
  path: "/portfolio/",
});

export default function PortfolioPage() {
  return (
    <SiteChrome>
      <InnerPage labelledBy="portfolio-heading">
        <p className="v2-kicker">Public registry</p>
        <h1 id="portfolio-heading" className="mt-2 text-3xl font-bold text-cream sm:text-4xl">
          Portfolio
        </h1>
        <p className="mt-3 max-w-2xl text-muted">
          Search, filter, and sort the ten kept public projects. Retired titles
          are omitted.
        </p>
        <div className="mt-8">
          <PortfolioExplorer />
        </div>
      </InnerPage>
    </SiteChrome>
  );
}
