import Link from "next/link";
import SiteChrome from "@/components/layout/SiteChrome";
import InnerPage from "@/components/layout/InnerPage";

export default function NotFound() {
  return (
    <SiteChrome>
      <InnerPage labelledBy="not-found-heading">
        <div className="mx-auto max-w-xl py-10 text-center">
          <p className="v2-kicker justify-center">404</p>
          <h1 id="not-found-heading" className="mt-3 text-3xl font-bold text-cream">
            Page not found
          </h1>
          <p className="mt-4 text-muted">
            That URL is not part of the public MarcusBR.dev site.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-lg bg-jade px-5 text-sm font-medium text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
            >
              Home
            </Link>
            <Link
              href="/portfolio/"
              className="inline-flex min-h-11 items-center rounded-lg border border-jade-border px-5 text-sm text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
            >
              Portfolio
            </Link>
          </div>
        </div>
      </InnerPage>
    </SiteChrome>
  );
}
