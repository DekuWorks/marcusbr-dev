import type { Metadata } from "next";
import SiteChrome from "@/components/layout/SiteChrome";
import InnerPage from "@/components/layout/InnerPage";
import PlanCard from "@/components/plans/PlanCard";
import { FUTURE_PLANS } from "@/lib/futurePlans";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Future Plans",
  description:
    "Planned DekuWorks initiatives with phase labels. Dates are targets, not completed work.",
  path: "/future-plans/",
});

export default function FuturePlansPage() {
  return (
    <SiteChrome>
      <InnerPage labelledBy="future-plans-page-heading">
        <p className="v2-kicker">Conservative public copy</p>
        <h1
          id="future-plans-page-heading"
          className="mt-2 text-3xl font-bold text-cream sm:text-4xl"
        >
          Future plans
        </h1>
        <p className="mt-3 max-w-2xl text-muted">
          NuitNet and StarMap stay independent of 241Runners Awareness. Unknown
          fields remain unspecified.
        </p>
        <ul className="mt-8 grid gap-4 lg:grid-cols-2">
          {FUTURE_PLANS.map((plan) => (
            <li key={plan.id}>
              <PlanCard plan={plan} />
            </li>
          ))}
        </ul>
      </InnerPage>
    </SiteChrome>
  );
}
