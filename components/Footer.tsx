import Image from "next/image";
import Link from "next/link";
import { GitHubIcon, LinkedInIcon } from "./icons/SocialIcons";
import SiteLogo from "./SiteLogo";
import CommandPaletteHint from "./CommandPaletteHint";
import PortfolioContainer from "@/components/layout/PortfolioContainer";
import { CINEMATIC_ASSETS } from "@/lib/cinematic/assets";
import { PUBLIC_ROUTE_LINKS, SITE_NAV } from "@/lib/navigation";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer-cinematic relative w-full overflow-hidden py-12">
      <div className="footer-cinematic__ambient" aria-hidden>
        <Image
          src={CINEMATIC_ASSETS.contactGlow}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          loading="lazy"
        />
      </div>
      <PortfolioContainer className="relative z-10">
        <div className="gold-rule mb-10" aria-hidden />
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-cream">
              <SiteLogo />
              <span className="font-bold">Marcus Brown</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Senior Full-Stack Developer and AI Engineer building public
              products and planned DekuWorks initiatives through 2032.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={SITE.social.github}
                className="social-icon-btn flex h-11 w-11 items-center justify-center rounded-lg border border-jade-border text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
                aria-label="GitHub profile"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a
                href={SITE.social.linkedin}
                className="social-icon-btn flex h-11 w-11 items-center justify-center rounded-lg border border-jade-border text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="social-icon-btn flex h-11 w-11 items-center justify-center rounded-lg border border-jade-border text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
                aria-label="Send email"
              >
                <span className="text-sm font-semibold">@</span>
              </a>
              <CommandPaletteHint alwaysVisible />
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-cream uppercase">
              Navigate
            </h2>
            <ul className="mt-4 space-y-2">
              {SITE_NAV.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-jade focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade rounded-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-cream uppercase">
              Public routes
            </h2>
            <ul className="mt-4 space-y-2">
              {PUBLIC_ROUTE_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-jade focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade rounded-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-cream uppercase">
              Connect
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-mono text-muted transition-colors hover:text-jade focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade rounded-sm"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.resumePath}
                  download={SITE.resumeFilename}
                  className="text-muted transition-colors hover:text-jade focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade rounded-sm"
                >
                  Download resume
                </a>
              </li>
              <li className="text-muted">{SITE.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-jade/10 pt-6 text-center">
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} Marcus Brown · DekuWorks LLC ·
            marcusbr.dev
          </p>
        </div>
      </PortfolioContainer>
    </footer>
  );
}
