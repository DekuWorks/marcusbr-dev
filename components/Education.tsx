"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import PortfolioContainer from "@/components/layout/PortfolioContainer";
import { EDUCATION } from "@/lib/education";
import { useMotionEnabled } from "@/hooks/useEffectsPreference";

export default function Education() {
  const { motionEnabled } = useMotionEnabled();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="w-full section-spacing-compact"
    >
      <PortfolioContainer>
        <p className="v2-kicker">Listed records only</p>
        <h2 id="education-heading" className="mt-2 text-3xl font-bold text-cream">
          Education
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          Official school logos are not in the local asset registry, so each
          record uses a labelled monogram fallback.
        </p>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {EDUCATION.map((item, index) => (
            <motion.li
              key={item.id}
              initial={motionEnabled ? { opacity: 0, y: 16 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: motionEnabled ? 0.35 : 0, delay: motionEnabled ? index * 0.06 : 0 }}
              className="glass-card rounded-2xl p-5"
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-jade-border bg-jade/10 text-xs font-bold text-jade-bright"
                  aria-hidden
                >
                  {item.monogram}
                </div>
                <GraduationCap className="h-4 w-4 text-jade" aria-hidden />
              </div>
              <h3 className="mt-4 font-semibold text-cream">{item.credential}</h3>
              <p className="mt-1 text-sm text-jade">{item.school}</p>
              <p className="mt-2 text-xs text-muted">
                {item.status === "in-progress"
                  ? `${item.period} · In progress`
                  : item.period || "Listed"}
              </p>
            </motion.li>
          ))}
        </ul>
      </PortfolioContainer>
    </section>
  );
}
