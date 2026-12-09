"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Globe,
  MapPin,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { AmbientBackground } from "./AmbientBackground";
import { PortfolioCanvas } from "./three/PortfolioCanvas";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { person, hero } = portfolioData;

  const fadeProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      };

  const focusPillars = [
    {
      index: "01",
      label: "Web Development",
      detail: "Responsive interfaces & full-stack apps",
      icon: Globe,
    },
    {
      index: "02",
      label: "AI Applications",
      detail: "LLM workflows & structured extraction",
      icon: Cpu,
    },
  ];

  const coreStack = [
    "Python",
    "JavaScript",
    "PHP",
    "React",
    "FastAPI",
    "MySQL",
    "PostgreSQL",
    "WordPress",
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#141714] text-[#F5F3EC] pt-24 pb-16 sm:pt-28 sm:pb-20 border-b border-[#2A2E2A]"
    >
      {/* Subtle architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.26]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #282E28 1px, transparent 1px), linear-gradient(to bottom, #282E28 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <AmbientBackground variant="hero" />

      <div className="relative z-10 mx-auto max-w-[1080px] px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-9 items-center">
          {/* Left Editorial Column */}
          <motion.div {...fadeProps} className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 border border-[#323832] bg-[#1D211D]/90 px-3.5 py-2 mb-6">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#8A9682]"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#C7CBC2]">
                {person.roleLabel}
              </span>
              <span className="text-[#56634F]" aria-hidden="true">
                /
              </span>
              <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#C78A70]">
                {person.focusLabel}
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-manrope)] text-[2.1rem] sm:text-5xl lg:text-[3.1rem] font-semibold tracking-[-0.025em] leading-[1.09] text-[#F5F3EC]">
              {hero.headlinePrefix}{" "}
              <span className="font-[family-name:var(--font-dm-serif)] italic font-normal text-[#E2DFD5]">
                {hero.headlineHighlight}
              </span>{" "}
              {hero.headlineMid}{" "}
              <span className="text-[#C7CBC2]">{hero.headlineEnd}</span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-[17px] leading-[1.7] text-[#BFC4BB]">
              {hero.supportingText}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={hero.primaryCta.href}
                className="group inline-flex h-12 items-center gap-2.5 bg-[#F5F3EC] px-6 text-sm font-medium tracking-[0.01em] text-[#141714] transition-all duration-200 hover:bg-[#E2DFD5] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#B77B61]"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="inline-flex h-12 items-center gap-2 border border-[#3E453E] bg-[#1D211D] px-6 text-sm font-medium tracking-[0.01em] text-[#F5F3EC] transition-all duration-200 hover:border-[#8A9682] hover:bg-[#252A25] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#77836F]"
              >
                <span>{hero.secondaryCta.label}</span>
              </a>
            </div>

            {/* Current Technology Interests Row */}
            <div className="mt-9 pt-5 border-t border-[#2A2E2A]">
              <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#9AA692] mb-2.5">
                {hero.exploringLabel}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {hero.exploringTopics.map((topic) => (
                  <span
                    key={topic}
                    className="inline-flex items-center gap-2 border border-[#2D332D] bg-[#1B1F1B] px-3 py-1.5 font-mono text-xs text-[#DFDDD4]"
                  >
                    <span
                      className="h-1 w-1 rounded-full bg-[#C78A70]"
                      aria-hidden="true"
                    />
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Digital Studio Workstation */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 18 },
                  animate: { opacity: 1, y: 0 },
                  transition: {
                    duration: 0.6,
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1] as const,
                  },
                })}
            className="lg:col-span-6"
          >
            <PortfolioCanvas />
          </motion.div>
        </div>

        {/* Accessible HTML Developer Profile Snapshot Dossier */}
        <aside
          aria-label="Developer profile snapshot"
          className="relative mt-10 border border-[#2E342E] border-t-2 border-t-[#77836F] bg-[#1A1E1A]/95 p-5 sm:p-6 shadow-[0_20px_40px_-26px_rgba(0,0,0,0.6)]"
        >
          {/* Corner registration ticks */}
          <span
            aria-hidden="true"
            className="absolute -bottom-px -left-px h-2.5 w-2.5 border-b border-l border-[#B77B61]"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b border-r border-[#77836F]"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#2C312C]">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#B77B61]"
              />
              <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#DFDDD4]">
                PROFILE / DEVELOPER SNAPSHOT
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 border border-[#2E342E] bg-[#141714] px-2.5 py-0.5 text-[11px] font-mono text-[#BFC4BB]">
                <MapPin className="h-3 w-3 text-[#C78A70]" aria-hidden="true" />
                <span>{person.location}</span>
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em] text-[#9AA692]">
                001
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            {/* Identity & Graduate Overview */}
            <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#2C312C] pb-4 md:pb-0 md:pr-5">
              <p className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[#F5F3EC]">
                {person.name}
              </p>
              <p className="mt-1 text-xs text-[#C7CBC2]">
                Information Technology Graduate · B.Sc. IT (2026)
              </p>

              <div className="mt-4 pt-3 border-t border-[#262B26]">
                <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#9AA692]">
                  CURRENT LEARNING INTERESTS
                </span>
                <p className="mt-1 text-xs leading-relaxed text-[#DFDDD4]">
                  Next.js, Blockchain &amp; emerging technologies
                </p>
              </div>
            </div>

            {/* Core Disciplines */}
            <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#2C312C] pb-4 md:pb-0 md:pr-5 space-y-2">
              <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#9AA692]">
                CORE DISCIPLINES
              </span>
              {focusPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.index}
                    className="flex items-start justify-between gap-2.5 border border-[#2A2F2A] bg-[#141714] px-3 py-2"
                  >
                    <div className="flex items-start gap-2">
                      <Icon
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C78A70]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#F5F3EC]">
                          {pillar.label}
                        </p>
                        <p className="text-[11px] text-[#9DA39A]">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-[#8A9682]">
                      {pillar.index}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Technologies & Featured Project */}
            <div className="md:col-span-4 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#9AA692]">
                    TECHNOLOGIES I WORK WITH
                  </span>
                  <Code2 className="h-3.5 w-3.5 text-[#8A9682]" aria-hidden="true" />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {coreStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#2C322C] bg-[#141714] px-2.5 py-1 font-mono text-[11px] text-[#D4D3CA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#262B26] flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#9DA39A]">
                  Case Study Spotlight
                </span>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.12em] uppercase text-[#D49B82] hover:text-[#F5F3EC] transition-colors"
                >
                  <span>Featured: MedIntel AI</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </aside>

        {/* Transition cue to About */}
        <div className="mt-10 flex items-center justify-between border-t border-[#262A26] pt-5">
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#9AA096]">
            SCROLL TO EXPLORE PORTFOLIO
          </span>
          <a
            href="#about"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] uppercase text-[#C7CBC2] hover:text-[#B77B61] transition-colors"
          >
            <span>01 / ABOUT</span>
            <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
