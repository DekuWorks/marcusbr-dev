import Link from "next/link";
import type { RETIRED_PROJECTS } from "@/lib/projects";

export default function RetiredProjectNotice({
  project,
}: {
  project: (typeof RETIRED_PROJECTS)[number];
}) {
  return (
    <div className="mx-auto max-w-2xl py-8 text-center">
      <p className="v2-kicker justify-center">Retired public page</p>
      <h1 className="mt-3 text-3xl font-bold text-cream">{project.name}</h1>
      <p className="mt-4 text-muted">
        This project is no longer listed on the public MarcusBR.dev portfolio.
        The original repository was not deleted. Use the current portfolio for
        kept public work.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/portfolio/"
          className="inline-flex min-h-11 items-center rounded-lg bg-jade px-5 text-sm font-medium text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
        >
          View portfolio
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-lg border border-jade-border px-5 text-sm text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
