/**
 * @fileoverview Floating glass navbar with homepage scroll-spy and route links.
 */

"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./Button";
import SiteLogo from "./SiteLogo";
import CommandPaletteHint from "./CommandPaletteHint";
import PortfolioContainer from "@/components/layout/PortfolioContainer";
import CursorSpotlight from "@/components/liquid/CursorSpotlight";
import ScrollProgressBar from "@/components/nav/ScrollProgressBar";
import NavMagneticLink from "@/components/nav/NavMagneticLink";
import { useLiquidInteractionEmitter } from "@/hooks/useLiquidInteraction";
import { useMotionEnabled } from "@/hooks/useEffectsPreference";
import { hrefToSectionId } from "@/lib/liquid/interactionState";
import { SITE } from "@/lib/site";
import { SITE_NAV } from "@/lib/navigation";
import {
  getActiveSectionHref,
  getSectionElements,
  isScrollSpyPaused,
  scrollToSection,
  SECTION_NAVIGATE_EVENT,
  type SectionNavigateDetail,
} from "@/lib/scrollToSection";

const HASH_NAV = SITE_NAV.filter(
  (item): item is (typeof SITE_NAV)[number] & { hash: string } =>
    "hash" in item && Boolean(item.hash),
);

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const { emit, emitSectionFromHref } = useLiquidInteractionEmitter();
  const { motionEnabled } = useMotionEnabled();
  const prevSectionRef = useRef(activeSection);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleHashClick = useCallback(
    (hash: string) => {
      setActiveSection(hash);
      emit({ type: "navPulse" });
      emitSectionFromHref(hash);
      if (isHome) {
        scrollToSection(hash, motionEnabled);
        window.history.pushState(null, "", hash);
      }
    },
    [emit, emitSectionFromHref, isHome, motionEnabled],
  );

  const handleNavHover = useCallback(() => {
    emit({ type: "uiHover", source: "nav" });
  }, [emit]);

  const updateActiveSection = useCallback(() => {
    if (!isHome || isScrollSpyPaused()) return;
    const sectionIds = HASH_NAV.map((link) => link.hash.slice(1));
    const sections = getSectionElements(sectionIds);
    const current = getActiveSectionHref(sections);
    setActiveSection(current);
  }, [isHome]);

  useEffect(() => {
    const onSectionNavigate = (event: Event) => {
      const { href } = (event as CustomEvent<SectionNavigateDetail>).detail;
      setActiveSection(href);
    };
    window.addEventListener(SECTION_NAVIGATE_EVENT, onSectionNavigate);
    return () =>
      window.removeEventListener(SECTION_NAVIGATE_EVENT, onSectionNavigate);
  }, []);

  useEffect(() => {
    if (activeSection === prevSectionRef.current) return;
    prevSectionRef.current = activeSection;
    const section = hrefToSectionId(activeSection);
    if (section) emit({ type: "sectionChange", section });
  }, [activeSection, emit]);

  useEffect(() => {
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [updateActiveSection]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const isActive = (item: (typeof SITE_NAV)[number]) => {
    if ("hash" in item && item.hash) {
      if (!isHome) return false;
      if (item.id === "home") {
        return activeSection === "#home" || activeSection === "/";
      }
      return activeSection === item.hash;
    }
    return pathname === item.href || pathname === item.href.replace(/\/$/, "");
  };

  const linkClass = (active: boolean, gold = false) =>
    `nav-link nav-link-underline relative z-10 shrink-0 rounded-full px-2 py-1.5 text-[10px] tracking-[0.12em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade focus-visible:ring-offset-2 focus-visible:ring-offset-background 2xl:px-2.5 2xl:text-[11px] ${
      active
        ? gold
          ? "font-medium text-gold-light"
          : "font-medium text-jade-bright"
        : gold
          ? "text-gold/80 hover:text-gold-light"
          : "text-muted hover:text-cream"
    }`;

  return (
    <header
      className={`nav-floating ${scrolled ? "is-scrolled is-compact" : ""}`}
    >
      <ScrollProgressBar />
      <PortfolioContainer className="pt-3">
        <CursorSpotlight className="relative">
          <div className="nav-floating__shell px-3 sm:px-4">
            <nav
              className="flex min-w-0 items-center gap-2 py-2.5 xl:gap-3"
              aria-label="Main navigation"
            >
              <Link
                href="/"
                onMouseEnter={handleNavHover}
                onFocus={handleNavHover}
                onClick={(event) => {
                  if (!isHome) return;
                  event.preventDefault();
                  handleHashClick("#home");
                }}
                aria-label={`${SITE.name} home`}
                className={`relative z-10 flex min-w-0 shrink-0 items-center gap-2 rounded-sm text-cream transition-all duration-300 hover:text-jade focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  scrolled ? "scale-[0.97]" : "scale-100"
                }`}
              >
                <SiteLogo className="h-8 w-auto shrink-0 sm:h-9" priority />
                <span
                  className={`hidden font-bold tracking-wide transition-all duration-300 sm:inline xl:hidden 2xl:inline ${
                    scrolled ? "text-sm" : "text-sm sm:text-base"
                  }`}
                >
                  {SITE.name}
                </span>
              </Link>

              <ul className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex">
                {SITE_NAV.map((item) => {
                  const active = isActive(item);
                  const gold = item.id === "command";
                  const hash = "hash" in item ? item.hash : undefined;
                  return (
                    <li key={item.id} className="shrink-0">
                      <NavMagneticLink>
                        {hash ? (
                          <a
                            href={isHome ? hash : item.href}
                            onMouseEnter={handleNavHover}
                            onFocus={handleNavHover}
                            onClick={(event) => {
                              if (!isHome) return;
                              event.preventDefault();
                              handleHashClick(hash);
                            }}
                            className={linkClass(active, gold)}
                            aria-current={active ? "page" : undefined}
                          >
                            {active && (
                              <motion.span
                                layoutId="nav-active-pill"
                                className="nav-active-pill"
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 30,
                                }}
                              />
                            )}
                            <span className="relative z-10 uppercase tracking-[0.12em]">
                              {item.label}
                            </span>
                          </a>
                        ) : (
                          <Link
                            href={item.href}
                            onMouseEnter={handleNavHover}
                            onFocus={handleNavHover}
                            className={linkClass(active, gold)}
                            aria-current={active ? "page" : undefined}
                          >
                            {active && (
                              <motion.span
                                layoutId="nav-active-pill"
                                className="nav-active-pill"
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 30,
                                }}
                              />
                            )}
                            <span className="relative z-10 uppercase tracking-[0.12em]">
                              {item.label}
                            </span>
                          </Link>
                        )}
                      </NavMagneticLink>
                    </li>
                  );
                })}
              </ul>

              <div className="relative z-10 ml-auto hidden shrink-0 items-center gap-2 xl:flex">
                <CommandPaletteHint />
                <Button
                  href={SITE.resumePath}
                  download={SITE.resumeFilename}
                  variant="ghost"
                  className="min-h-10 px-3"
                >
                  <Download className="h-4 w-4" aria-hidden />
                  Resume
                </Button>
                <Button
                  href={isHome ? "#contact" : "/#contact"}
                  variant="primary"
                  className="min-h-10 uppercase tracking-[0.12em]"
                  onClick={() => {
                    if (isHome) handleHashClick("#contact");
                  }}
                >
                  Let&apos;s Connect
                  <ArrowUpRight className="btn-icon-shift h-4 w-4" aria-hidden />
                </Button>
              </div>

              <button
                type="button"
                className="relative z-10 ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-cream transition-colors hover:bg-jade/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade xl:hidden"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
              >
                {mobileOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </nav>
          </div>
        </CursorSpotlight>
      </PortfolioContainer>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 border-t border-jade/10 bg-[rgba(10,16,13,0.92)] backdrop-blur-xl xl:hidden"
          >
            <PortfolioContainer>
              <ul className="flex flex-col gap-1 py-4">
                {SITE_NAV.map((item) => {
                  const active = isActive(item);
                  const hash = "hash" in item ? item.hash : undefined;
                  return (
                    <li key={item.id}>
                      <a
                        href={hash ? (isHome ? hash : item.href) : item.href}
                        onMouseEnter={handleNavHover}
                        onFocus={handleNavHover}
                        onClick={(event) => {
                          if (hash && isHome) {
                            event.preventDefault();
                            handleHashClick(hash);
                          }
                          setMobileOpen(false);
                        }}
                        className={`nav-link relative flex min-h-11 items-center rounded-lg px-3 text-sm transition-colors hover:text-jade focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade ${
                          active
                            ? item.id === "command"
                              ? "font-medium text-gold-light"
                              : "font-medium text-jade-bright"
                            : "text-muted"
                        }`}
                        aria-current={active ? "page" : undefined}
                      >
                        {active && (
                          <motion.span
                            layoutId="nav-active-pill-mobile"
                            className="nav-active-pill nav-active-pill-drawer"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                          />
                        )}
                        <span className="relative z-10">{item.label}</span>
                      </a>
                    </li>
                  );
                })}
                <li className="pt-2">
                  <a
                    href={SITE.resumePath}
                    download={SITE.resumeFilename}
                    className="mb-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-jade-border bg-card/50 px-5 py-2.5 text-sm font-medium text-cream transition-all hover:border-jade/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
                  >
                    <Download className="h-4 w-4" aria-hidden />
                    Download Resume
                  </a>
                  <a
                    href={isHome ? "#contact" : "/#contact"}
                    onClick={(event) => {
                      if (isHome) {
                        event.preventDefault();
                        handleHashClick("#contact");
                      }
                      setMobileOpen(false);
                    }}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-jade/30 bg-jade px-5 py-2.5 text-sm font-medium tracking-[0.12em] text-background uppercase transition-all hover:bg-jade/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    Let&apos;s Connect
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </li>
              </ul>
            </PortfolioContainer>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
