/** Contact section with mailto inquiry types. Static hosting has no form backend. */
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download, Mail, MapPin } from "lucide-react";
import Button from "./Button";
import { GitHubIcon, LinkedInIcon } from "./icons/SocialIcons";
import MagneticButton from "@/components/motion/MagneticButton";
import LiquidBorder from "@/components/liquid/LiquidBorder";
import GlassPanel from "@/components/liquid/GlassPanel";
import PortfolioContainer from "@/components/layout/PortfolioContainer";
import ReadableCopy from "@/components/layout/ReadableCopy";
import { useMotionEnabled } from "@/hooks/useEffectsPreference";
import { CINEMATIC_ASSETS } from "@/lib/cinematic/assets";
import { INQUIRY_TYPES, inquiryMailto } from "@/lib/contact";
import { SITE } from "@/lib/site";

export default function CTABar() {
  const { motionEnabled } = useMotionEnabled();

  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      className="w-full section-spacing-compact pb-[max(4rem,env(safe-area-inset-bottom,0px)+1rem)]"
    >
      <PortfolioContainer>
        <motion.div
          initial={motionEnabled ? { opacity: 0, y: 20 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: motionEnabled ? 0.45 : 0 }}
        >
          <LiquidBorder className="cta-liquid-border cta-cinematic overflow-hidden rounded-2xl shadow-glow">
            <GlassPanel className="cta-liquid-panel relative overflow-hidden rounded-2xl border-0 p-8 sm:p-10 lg:p-12">
              <div className="cta-cinematic__bg pointer-events-none absolute inset-0" aria-hidden>
                <Image
                  src={CINEMATIC_ASSETS.contactGlow}
                  alt=""
                  fill
                  sizes="(max-width: 1800px) 100vw, 1800px"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
              <div className="relative z-10 grid gap-10 lg:grid-cols-2">
                <div>
                  <p className="v2-kicker">Contact</p>
                  <h2 id="cta-heading" className="mt-2 text-2xl font-bold text-cream sm:text-3xl">
                    Start with a clear inquiry
                  </h2>
                  <ReadableCopy className="mt-3 text-muted">
                    <p>
                      This public site cannot host a secure form backend. Choose
                      an inquiry type to open your email client, or use the
                      resume and social links.
                    </p>
                  </ReadableCopy>
                  <p className="mt-4 flex items-center gap-2 text-sm text-muted">
                    <MapPin className="h-4 w-4 text-jade" aria-hidden />
                    {SITE.location}
                  </p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="mt-4 inline-block font-mono text-sm text-jade-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade rounded-sm"
                  >
                    {SITE.email}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                    Inquiry type
                  </p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {INQUIRY_TYPES.map((inquiry) => (
                      <li key={inquiry.id}>
                        <a
                          href={inquiryMailto(inquiry.subject)}
                          className="flex min-h-11 items-center rounded-lg border border-jade-border bg-card/70 px-3 text-sm text-cream hover:border-jade/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
                        >
                          {inquiry.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-col gap-3">
                    <MagneticButton>
                      <Button href={`mailto:${SITE.email}`} variant="primary" className="min-h-11 w-full">
                        <Mail className="h-4 w-4" aria-hidden />
                        Email Marcus
                      </Button>
                    </MagneticButton>
                    <MagneticButton>
                      <Button
                        href={SITE.resumePath}
                        download={SITE.resumeFilename}
                        variant="secondary"
                        className="min-h-11 w-full"
                      >
                        <Download className="h-4 w-4" aria-hidden />
                        Download resume
                      </Button>
                    </MagneticButton>
                    <div className="flex gap-3">
                      <Button href={SITE.social.linkedin} variant="ghost" className="min-h-11 flex-1">
                        <LinkedInIcon className="h-4 w-4" />
                        LinkedIn
                      </Button>
                      <Button href={SITE.social.github} variant="ghost" className="min-h-11 flex-1">
                        <GitHubIcon className="h-4 w-4" />
                        GitHub
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </GlassPanel>
          </LiquidBorder>
        </motion.div>
      </PortfolioContainer>
    </section>
  );
}
