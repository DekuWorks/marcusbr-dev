import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PortfolioContainer from "@/components/layout/PortfolioContainer";
import { FUTURE_PLANS } from "@/lib/futurePlans";

export default function FuturePlansPreview() {
  return (
    <section
      id="future-plans"
      aria-labelledby="future-plans-heading"
      className="w-full section-spacing"
    >
      <PortfolioContainer>
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="v2-kicker">Planned initiatives</p>
            <h2
              id="future-plans-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-cream sm:text-4xl"
            >
              Future plans
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              Phase labels only. Unknown stacks, dates, and dependencies stay
              unspecified.
            </p>
          </div>
          <Link
            href="/future-plans/"
            className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade rounded-sm"
          >
            All future plans
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {FUTURE_PLANS.map((plan) => (
            <li key={plan.id} id={plan.id}>
              <article className="glass-card flex h-full flex-col rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold-border bg-gold/10 text-sm font-bold text-gold-light"
                    aria-hidden
                  >
                    {plan.monogram}
                  </div>
                  <span className="v2-phase">{plan.phase}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-cream">{plan.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {plan.synopsis}
                </p>
                <p className="mt-3 text-xs text-muted">{plan.targetMilestone}</p>
                <Link
                  href={plan.href}
                  className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-jade-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade rounded-sm"
                >
                  Details
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </PortfolioContainer>
    </section>
  );
}
