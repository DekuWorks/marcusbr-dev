import Link from "next/link";
import type { FuturePlan } from "@/lib/futurePlans";

export default function PlanCard({
  plan,
  showInnovationLink = true,
}: {
  plan: FuturePlan;
  showInnovationLink?: boolean;
}) {
  return (
    <article id={plan.id} className="glass-card scroll-mt-28 rounded-2xl p-6">
      <div className="flex items-start justify-between gap-3">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold-border bg-gold/10 text-sm font-bold text-gold-light"
          aria-hidden
        >
          {plan.monogram}
        </div>
        <span className="v2-phase">{plan.phase}</span>
      </div>
      <h2 className="mt-4 text-xl font-semibold text-cream">{plan.name}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{plan.synopsis}</p>
      <dl className="mt-4 space-y-2 text-sm">
        <div>
          <dt className="text-xs tracking-wide text-muted uppercase">Research objective</dt>
          <dd className="text-cream/90">{plan.researchObjective}</dd>
        </div>
        <div>
          <dt className="text-xs tracking-wide text-muted uppercase">Proposed stack</dt>
          <dd className="text-cream/90">{plan.proposedStack.join(", ")}</dd>
        </div>
        <div>
          <dt className="text-xs tracking-wide text-muted uppercase">Target milestone</dt>
          <dd className="text-cream/90">{plan.targetMilestone}</dd>
        </div>
        <div>
          <dt className="text-xs tracking-wide text-muted uppercase">Dependencies</dt>
          <dd className="text-cream/90">{plan.dependencies}</dd>
        </div>
        <div>
          <dt className="text-xs tracking-wide text-muted uppercase">Application</dt>
          <dd className="text-cream/90">{plan.realWorldApplication}</dd>
        </div>
      </dl>
      {showInnovationLink && plan.href.startsWith("/innovation/") && (
        <Link
          href={plan.href}
          className="mt-4 inline-flex min-h-11 items-center text-sm text-jade-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade rounded-sm"
        >
          Open Innovation Lab entry
        </Link>
      )}
    </article>
  );
}
