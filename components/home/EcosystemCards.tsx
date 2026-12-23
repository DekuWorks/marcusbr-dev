import Link from "next/link";
import {
  FlaskConical,
  FolderKanban,
  Lock,
  Map,
} from "lucide-react";
import PortfolioContainer from "@/components/layout/PortfolioContainer";

const CARDS = [
  {
    href: "/portfolio/",
    title: "Product Portfolio",
    copy: "Kept public products with official icons, status, and case studies.",
    icon: FolderKanban,
  },
  {
    href: "/innovation/",
    title: "Innovation Lab",
    copy: "Hardware, robotics, and wearable research marked as planned work.",
    icon: FlaskConical,
  },
  {
    href: "/#vision",
    title: "Future Roadmap",
    copy: "Vision 2032 targets. Dates are plans, not completed milestones.",
    icon: Map,
  },
  {
    href: "/command/",
    title: "Command Center",
    copy: "Public sign-in gate. Private dashboard data is not on this site.",
    icon: Lock,
  },
] as const;

export default function EcosystemCards() {
  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-heading"
      className="w-full section-spacing-compact"
    >
      <PortfolioContainer>
        <p className="v2-kicker">DekuWorks ecosystem</p>
        <h2 id="ecosystem-heading" className="mt-2 text-2xl font-bold text-cream sm:text-3xl">
          Four public surfaces
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {CARDS.map((card) => (
            <li key={card.href}>
              <Link
                href={card.href}
                className="v2-eco-card flex h-full flex-col p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <card.icon className="h-5 w-5 text-gold" aria-hidden />
                <h3 className="mt-4 text-lg font-semibold text-cream">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{card.copy}</p>
              </Link>
            </li>
          ))}
        </ul>
      </PortfolioContainer>
    </section>
  );
}
