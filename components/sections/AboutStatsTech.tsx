/** About section with career stats and quick bio summary. */
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Brain, Code2, FolderKanban, Rocket } from "lucide-react";
import Button from "@/components/Button";
import Section from "@/components/layout/Section";
import CursorSpotlight from "@/components/liquid/CursorSpotlight";
import { useMotionEnabled } from "@/hooks/useEffectsPreference";
import { SITE } from "@/lib/site";
import { getVerifiedMetrics } from "@/lib/metrics";

const metricIcons = {
  projects: FolderKanban,
  live: Rocket,
  roadmap: Code2,
  initiatives: Brain,
  education: Brain,
} as const;

const stats = getVerifiedMetrics().slice(0, 4).map((metric) => ({
  ...metric,
  icon: metricIcons[metric.id as keyof typeof metricIcons] ?? FolderKanban,
}));

export default function AboutStatsTech() {
  const { motionEnabled } = useMotionEnabled();

  return (
    <Section id="about" aria-labelledby="about-heading">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-6 xl:gap-8">
          <motion.article
            initial={motionEnabled ? { opacity: 0, y: 20 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: motionEnabled ? 0.45 : 0 }}
            className="glass-card relative overflow-hidden rounded-2xl border border-jade/20 p-6 shadow-glow-sm sm:p-8 lg:col-span-3"
          >
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-jade/10 blur-3xl"
              aria-hidden
            />
            <p className="mb-2 text-[11px] font-semibold tracking-[0.2em] text-jade uppercase">
              About
            </p>
            <h2
              id="about-heading"
              className="text-2xl font-bold text-cream sm:text-3xl"
            >
              About Me
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                I&apos;m {SITE.name}, a Senior Full Stack Developer, AI Engineer,
                and STEM Engineer based in {SITE.location}, with 8+ years of software development experience
                building SaaS platforms, cross-platform mobile applications,
                cloud-native systems, and AI-assisted product experiences.
              </p>
              <p>
                As the founder of{" "}
                <span className="font-medium text-jade">DekuWorks</span>, I lead
                the full SDLC — from architecture and development to deployment
                — for SaaS products, client platforms, and mission-driven
                technology solutions.
              </p>
              <p>
                My STEM engineering roadmap extends into electronics, robotics,
                embedded systems, and hardware prototyping, with future research
                clearly distinguished from shipped software.
              </p>
            </div>
            <Button
              href="#skills"
              variant="secondary"
              className="mt-6 min-h-11 w-full sm:w-auto"
            >
              Explore Tech Stack
              <ArrowUpRight className="btn-icon-shift h-4 w-4" aria-hidden />
            </Button>
          </motion.article>

          <motion.div
            initial={motionEnabled ? { opacity: 0, y: 20 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: motionEnabled ? 0.45 : 0,
              delay: motionEnabled ? 0.08 : 0,
            }}
            className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-2"
            aria-label="Career statistics"
          >
            {stats.map((stat) => (
              <CursorSpotlight key={stat.id} className="rounded-xl">
                <div className="glass-card interactive-lift flex h-full flex-col items-center justify-center rounded-xl border border-jade/15 p-4 text-center sm:p-5">
                  <stat.icon className="mb-2 h-6 w-6 text-jade" aria-hidden />
                  <p className="text-2xl font-bold text-jade-bright sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              </CursorSpotlight>
            ))}
          </motion.div>
        </div>
    </Section>
  );
}
