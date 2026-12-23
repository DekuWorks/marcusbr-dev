import type { Metadata } from "next";
import SiteChrome from "@/components/layout/SiteChrome";
import InnerPage from "@/components/layout/InnerPage";
import PlanCard from "@/components/plans/PlanCard";
import { getInnovationPlans } from "@/lib/futurePlans";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Innovation Lab",
  description:
    "Hardware, robotics, and wearable research initiatives listed as planned work.",
  path: "/innovation/",
});

export default function InnovationPage() {
  const plans = getInnovationPlans();

  return (
    <SiteChrome>
      <InnerPage labelledBy="innovation-heading">
        <p className="v2-kicker">Research surfaces</p>
        <h1 id="innovation-heading" className="mt-2 text-3xl font-bold text-cream sm:text-4xl">
          Innovation Lab
        </h1>
        <p className="mt-3 max-w-2xl text-muted">
          These entries are research or concept work. They are not shipping
          products.
        </p>
        <ul className="mt-8 grid gap-4 lg:grid-cols-2">
          {plans.map((plan) => (
            <li key={plan.id}>
              <PlanCard plan={plan} showInnovationLink={false} />
            </li>
          ))}
        </ul>
      </InnerPage>
    </SiteChrome>
  );
}
