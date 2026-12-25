import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "DekuWorks AI & Automation",
  description: "Practical AI automation, software integrations and digital front-desk workflows for small businesses.",
  alternates: { canonical: "/automation/" },
};

const services = [
  { title: "Digital front desk", detail: "Answer routine questions from approved content and route sensitive requests to staff." },
  { title: "Workflow automation", detail: "Connect existing tools and reduce repetitive administrative work." },
  { title: "Software & API integrations", detail: "Build focused internal tools, dashboards and reliable integrations." },
  { title: "Technical support", detail: "Document, monitor and maintain agreed systems after delivery." },
];

export default function AutomationPage() {
  const contact = `mailto:${SITE.email}?subject=${encodeURIComponent("DekuWorks automation discovery")}`;
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <Link href="/" className="inline-block underline underline-offset-4">Back to portfolio</Link>
      <p className="mt-12 text-sm font-semibold uppercase tracking-widest text-emerald-300">DekuWorks LLC / AI &amp; Automation</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">Less repetitive work. More time for people.</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed">I help small businesses connect software, automate routine tasks and build practical AI-assisted workflows with human oversight.</p>
      <a href={contact} className="mt-8 inline-flex rounded-lg bg-emerald-300 px-5 py-3 font-semibold text-black hover:bg-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-4">Request a discovery conversation</a>
      <section aria-labelledby="services-heading" className="mt-16">
        <h2 id="services-heading" className="text-2xl font-semibold">Services</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {services.map((service) => (
            <article key={service.title} className="rounded-xl border border-white/20 p-6">
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="mt-2 leading-relaxed">{service.detail}</p>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="care-heading" className="mt-12 rounded-xl border border-emerald-300/40 p-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-300">Initial focus: funeral homes</p>
        <h2 id="care-heading" className="mt-2 text-2xl font-semibold">Support staff. Preserve personal care.</h2>
        <p className="mt-3 leading-relaxed">The digital front-desk concept uses approved information for routine questions and prioritizes human handoff for immediate needs. It does not replace funeral directors or independently quote prices, confirm arrangements or provide professional advice. Production integrations are scoped and tested with each business before launch.</p>
        <p className="mt-3 text-sm">Prototype stage; live AI and telephone integrations are not yet offered as a verified production deployment.</p>
      </section>
      <p className="mt-12">Marcus Brown · DekuWorks LLC</p>
    </main>
  );
}
