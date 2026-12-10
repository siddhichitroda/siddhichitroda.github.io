"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight, FileText, MapPin } from "lucide-react";
import { DOMAIN_DOORS, portfolioData } from "@/data/portfolio";
import { AmbientBackground } from "./AmbientBackground";
import { ProfileCutout } from "./ProfileCutout";
import { RoleSwitcher } from "./RoleSwitcher";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { person, hero } = portfolioData;

  const fadeProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[var(--surface-hero)] text-[var(--ink-primary)] pt-24 pb-14 sm:pt-28 sm:pb-16 border-b border-[var(--border-hairline)] transition-colors duration-300"
    >
      <AmbientBackground variant="hero" />

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left Foreground: Large, Centered Real Cutout Standing Naturally in Warm Oat Space */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col items-center justify-end">
            <ProfileCutout />
          </div>

          {/* Right: Editorial Identity, Flip-Calendar Role Switcher & Calls to Action */}
          <motion.div
            {...fadeProps}
            className="lg:col-span-7 order-1 lg:order-2 pb-2 lg:pb-8"
          >
            {/* Studio Concept Eyebrow */}
            <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface-paper)]/90 px-4 py-1.5 mb-5 shadow-xs">
              <span
                className="h-2 w-2 rounded-full bg-[var(--accent-coral)]"
                aria-hidden="true"
              />
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.15em] uppercase text-[var(--ink-primary)]">
                {hero.studioLabel}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.12em] uppercase text-[var(--ink-muted)] mb-2.5">
              <span className="text-[var(--accent-olive)] font-medium">
                {person.roleLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--accent-coral-ink)] font-medium">
                {person.focusLabel}
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-manrope)] text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-[-0.03em] leading-[1.06] text-[var(--ink-primary)]">
              <span className="block text-xl sm:text-2xl font-medium tracking-[-0.01em] text-[var(--ink-muted)] mb-1.5">
                {person.name}
              </span>
              {hero.headlinePrefix}{" "}
              <span className="font-[family-name:var(--font-dm-serif)] italic font-normal text-[var(--accent-coral-ink)]">
                {hero.headlineHighlight}
              </span>{" "}
              {hero.headlineMid}{" "}
              <span className="underline decoration-[var(--accent-marigold)]/75 decoration-2 underline-offset-6">
                {hero.headlineEnd}
              </span>
            </h1>

            {/* Rectangular Animated Role Switcher */}
            <RoleSwitcher />

            <p className="mt-4 max-w-2xl text-base sm:text-[17px] leading-[1.72] text-[var(--ink-secondary)]">
              {hero.supportingText}
            </p>

            {/* Primary Actions: Explore My World, Contact Me, Resume */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={hero.primaryCta.href}
                className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[var(--ink-primary)] px-6 text-sm font-semibold tracking-[0.01em] text-[var(--surface-page)] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-coral)] hover:text-[#FAF4EA]"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-paper)] px-6 text-sm font-medium text-[var(--ink-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-coral)] hover:bg-[var(--surface-muted)]"
              >
                <span>{hero.secondaryCta.label}</span>
              </a>

              <a
                href={person.resumePath}
                download="Siddhi_Chitroda_Resume.pdf"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-muted)]/60 px-5 text-sm font-medium text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--accent-olive)] hover:bg-[var(--surface-paper)]"
              >
                <FileText className="h-4 w-4 text-[var(--accent-coral-ink)]" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>

            {/* Domain Quick-Links & Location */}
            <div className="mt-8 pt-5 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {DOMAIN_DOORS.map((door) => (
                  <a
                    key={door.id}
                    href={`#worlds`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-paper)] px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)] hover:border-[var(--accent-coral)] hover:text-[var(--ink-primary)] transition-colors"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: door.accentHex }}
                      aria-hidden="true"
                    />
                    <span>{door.title}</span>
                  </a>
                ))}
              </div>

              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] uppercase text-[var(--ink-muted)] shrink-0">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-coral-ink)]" aria-hidden="true" />
                <span>{person.location}</span>
              </span>
            </div>
          </motion.div>
        </div>

        {/* Transition prompt down to Architectural Doors Gallery */}
        <div className="mt-8 flex items-center justify-between border-t border-[var(--border-hairline)] pt-5">
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
            INTERACTIVE 3D GALLERY · FOUR ARCHITECTURAL DOORS BELOW
          </span>
          <a
            href="#worlds"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--accent-coral-ink)] hover:text-[var(--ink-primary)] transition-colors"
          >
            <span>Enter 01 / Build · AI · UI/UX · Creative</span>
            <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
