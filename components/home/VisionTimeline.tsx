"use client";

import { useCallback, useEffect, useId, useState, type KeyboardEvent } from "react";
import PortfolioContainer from "@/components/layout/PortfolioContainer";
import { ROADMAP_YEARS } from "@/lib/roadmap";

function yearFromHash(hash: string): number | null {
  const value = hash.replace(/^#/, "").replace(/^year-/, "");
  const year = Number(value);
  return ROADMAP_YEARS.some((entry) => entry.year === year) ? year : null;
}

export default function VisionTimeline() {
  const labelId = useId();
  const [activeYear, setActiveYear] = useState<(typeof ROADMAP_YEARS)[number]["year"]>(
    ROADMAP_YEARS[0].year,
  );

  const selectYear = useCallback((year: (typeof ROADMAP_YEARS)[number]["year"]) => {
    setActiveYear(year);
    window.history.replaceState(null, "", `#${year}`);
  }, []);

  useEffect(() => {
    const applyHash = () => {
      const year = yearFromHash(window.location.hash);
      if (!year) return;
      setActiveYear(year as (typeof ROADMAP_YEARS)[number]["year"]);
      document.getElementById("vision")?.scrollIntoView({ block: "start" });
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  const onRailKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = ROADMAP_YEARS.findIndex((entry) => entry.year === activeYear);
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = ROADMAP_YEARS[Math.min(index + 1, ROADMAP_YEARS.length - 1)];
      selectYear(next.year);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = ROADMAP_YEARS[Math.max(index - 1, 0)];
      selectYear(next.year);
    }
    if (event.key === "Home") {
      event.preventDefault();
      selectYear(ROADMAP_YEARS[0].year);
    }
    if (event.key === "End") {
      event.preventDefault();
      selectYear(ROADMAP_YEARS[ROADMAP_YEARS.length - 1].year);
    }
  };

  const active = ROADMAP_YEARS.find((entry) => entry.year === activeYear) ?? ROADMAP_YEARS[0];

  return (
    <section
      id="vision"
      aria-labelledby="vision-heading"
      className="w-full section-spacing"
    >
      <PortfolioContainer>
        <p className="v2-kicker">Targets, not completions</p>
        <h2 id="vision-heading" className="mt-2 text-3xl font-bold text-cream sm:text-4xl">
          Vision 2032
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Each year is a planned target. Share a year with a hash such as{" "}
          <a href="#2027" className="text-cream underline underline-offset-2">
            #2027
          </a>
          .
        </p>
        <div className="sr-only" aria-hidden>
          {ROADMAP_YEARS.map((entry) => (
            <span key={entry.year} id={String(entry.year)} />
          ))}
        </div>

        <div
          className="vision-rail mt-8"
          role="tablist"
          aria-labelledby={labelId}
          onKeyDown={onRailKeyDown}
        >
          <span id={labelId} className="sr-only">
            Vision 2032 years
          </span>
          {ROADMAP_YEARS.map((entry) => (
            <button
              key={entry.year}
              type="button"
              role="tab"
              id={`year-tab-${entry.year}`}
              aria-selected={entry.year === activeYear}
              aria-controls={`year-panel-${entry.year}`}
              tabIndex={entry.year === activeYear ? 0 : -1}
              className="vision-year-btn px-3 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
              onClick={() => selectYear(entry.year)}
            >
              <span className="block text-lg font-bold">{entry.year}</span>
              <span className="mt-1 block text-xs">{entry.title}</span>
            </button>
          ))}
        </div>

        <div
          className="mt-6 hidden rounded-2xl border border-gold-border bg-card/80 p-6 lg:block"
          role="tabpanel"
          id={`year-panel-${active.year}`}
          aria-labelledby={`year-tab-${active.year}`}
        >
          <p className="v2-phase">Planned target</p>
          <h3 className="mt-3 text-2xl font-bold text-cream">
            {active.year} · {active.title}
          </h3>
          <p className="mt-2 text-muted">{active.summary}</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/90">
            {active.milestones.map((milestone) => (
              <li key={milestone}>{milestone}</li>
            ))}
          </ul>
        </div>

        <ol className="vision-stack mt-8">
          {ROADMAP_YEARS.map((entry) => (
            <li
              key={entry.year}
              className="rounded-2xl border border-jade-border bg-card/80 p-5"
            >
              <p className="v2-phase">Planned target</p>
              <h3 className="mt-3 text-xl font-bold text-cream">
                <a href={`#${entry.year}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade rounded-sm">
                  {entry.year} · {entry.title}
                </a>
              </h3>
              <p className="mt-2 text-sm text-muted">{entry.summary}</p>
              <ul className="mt-3 space-y-1 text-sm text-cream/90">
                {entry.milestones.map((milestone) => (
                  <li key={milestone}>{milestone}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </PortfolioContainer>
    </section>
  );
}
