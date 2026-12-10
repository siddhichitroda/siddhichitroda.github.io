"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight, FileText, MapPin, Sparkles } from "lucide-react";
import { useState } from "react";
import { DOMAIN_DOORS, portfolioData } from "@/data/portfolio";
import { AbilityCardModal } from "./AbilityCard3D";
import { AmbientBackground } from "./AmbientBackground";
import { ProfileCutout } from "./ProfileCutout";
import { RoleSwitcher } from "./RoleSwitcher";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { person, hero } = portfolioData;
  const [abilityModalOpen, setAbilityModalOpen] = useState(false);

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
      className="relative overflow-hidden text-[var(--ink-primary)] pt-[114px] pb-12 sm:pt-28 sm:pb-14 border-b border-[var(--border-hairline)] transition-colors duration-300"
      style={{
        backgroundImage: "var(--hero-gradient)",
      }}
    >
      {/* Soft top/bottom Hero Vignette Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: "var(--hero-vignette)" }}
      />

      <AmbientBackground variant="hero" />

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-end">
          {/* Left Column: Editorial Introduction, Physical Flip-Calendar & CTAs */}
          <motion.div
            {...fadeProps}
            className="lg:col-span-7 order-1 pb-2 lg:pb-6"
          >
            {/* Subtle Eyebrow Tag */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-3.5 py-1.5 mb-5 backdrop-blur-xs">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-terracotta)]"
                aria-hidden="true"
              />
              <span className="font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--ink-secondary)]">
                {person.roleLabel} · {person.focusLabel}
              </span>
            </div>

            {/* Hero Sentence Seamlessly Leading Into Physical Flip-Calendar */}
            <h1 className="font-[family-name:var(--font-manrope)] text-[2.55rem] sm:text-[3.5rem] lg:text-[4.15rem] font-semibold tracking-[-0.03em] leading-[1.0] text-[var(--ink-primary)]">
              <span className="block">Hi, I&apos;m Siddhi.</span>
              <span className="mt-1.5 block text-[var(--ink-primary)]/50">
                I am
              </span>
            </h1>

            {/* Rectangular 3D Paper Flip-Calendar Completing the Sentence */}
            <RoleSwitcher />

            <p className="mt-4 max-w-xl text-base sm:text-[17px] leading-[1.7] text-[var(--ink-secondary)]">
              {hero.supportingText}
            </p>

            {/* Primary Actions matching Reference Pill Styling */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={hero.primaryCta.href}
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-[var(--btn-bg)] pl-6 pr-2.5 text-sm font-semibold tracking-[0.01em] text-[var(--btn-fg)] shadow-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>{hero.primaryCta.label}</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface-page)] text-[var(--ink-primary)] transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href={hero.secondaryCta.href}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--chip-bg)] px-6 text-sm font-medium text-[var(--ink-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--surface-paper)]"
              >
                <span>{hero.secondaryCta.label}</span>
              </a>

              <a
                href={person.resumePath}
                download="Siddhi_Chitroda_Resume.pdf"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-transparent px-5 text-sm font-medium text-[var(--ink-secondary)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>

            {/* Domain Quick-Links & Location */}
            <div className="mt-8 pt-5 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {DOMAIN_DOORS.map((door) => (
                  <a
                    key={door.id}
                    href="#worlds"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--chip-bg)] px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)] hover:border-[var(--accent-coral)] hover:text-[var(--ink-primary)] transition-colors"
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
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{person.location}</span>
              </span>
            </div>
          </motion.div>

          {/* Right Foreground: Grayscale-to-Color Cutout Portrait + Ability Card Trigger */}
          <div className="relative lg:col-span-5 order-2 flex flex-col items-center justify-end">
            <ProfileCutout />

            {/* Subtle Ability Card Modal Button tucked beside waist base */}
            <button
              type="button"
              onClick={() => setAbilityModalOpen(true)}
              data-testid="hero-ability-card-trigger"
              className="mt-2 sm:mt-0 sm:absolute sm:bottom-10 sm:left-4 z-30 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1A1818]/78 px-4 py-2 text-xs font-medium text-[#E8E4E0] shadow-lg backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1A1818] cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C4B0B0]" aria-hidden="true" />
              <span>My ability card</span>
            </button>
          </div>
        </div>

        {/* Lower Studio Anchor Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4 font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
          <span>B.SC. INFORMATION TECHNOLOGY · CLASS OF 2026</span>
          <span className="hidden sm:inline">HOVER PORTRAIT FOR COLOUR · PULL ROPE FOR THEME</span>
          <a
            href="#worlds"
            className="inline-flex items-center gap-1.5 font-medium text-[var(--ink-primary)] hover:text-[var(--accent-coral-ink)] transition-colors"
          >
            <span>Scroll to explore</span>
            <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <AbilityCardModal
        open={abilityModalOpen}
        onClose={() => setAbilityModalOpen(false)}
      />
    </section>
  );
}
