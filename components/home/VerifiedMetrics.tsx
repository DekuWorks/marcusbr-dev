import { getVerifiedMetrics } from "@/lib/metrics";
import PortfolioContainer from "@/components/layout/PortfolioContainer";

export default function VerifiedMetrics() {
  const metrics = getVerifiedMetrics();

  return (
    <section
      id="metrics"
      aria-labelledby="metrics-heading"
      className="w-full section-spacing-compact"
    >
      <PortfolioContainer>
        <p className="v2-kicker">Verified from public records</p>
        <h2 id="metrics-heading" className="mt-2 text-2xl font-bold text-cream sm:text-3xl">
          Current public snapshot
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Counts come from the cleaned project registry, listed credentials, and
          the Vision 2032 target window. They are not marketing totals.
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
          {metrics.map((metric) => (
            <div key={metric.id} className="v2-metric px-4 py-5 text-center">
              <dt className="text-[11px] font-medium tracking-[0.14em] text-muted uppercase">
                {metric.label}
              </dt>
              <dd className="mt-2 text-2xl font-bold text-jade-bright">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </PortfolioContainer>
    </section>
  );
}
