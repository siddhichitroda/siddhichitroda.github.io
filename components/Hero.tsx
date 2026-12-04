"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { AmbientBackground } from "./AmbientBackground";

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

  const currentFocusItems = [
    { index: "01", label: "Web Development" },
    { index: "02", label: "AI Applications" },
    { index: "03", label: "Emerging Technologies" },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#171A18] text-[#F5F3EC] pt-28 pb-20 sm:pt-36 sm:pb-28 border-b border-[#2A2E2A]"
    >
      {/* Subtle architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #282C28 1px, transparent 1px), linear-gradient(to bottom, #282C28 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <AmbientBackground variant="hero" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <motion.div {...fadeProps} className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 border border-[#2E332E] bg-[#202320] px-3.5 py-2 mb-8">
              <span
                className="h-1.5 w-1.5 bg-[#77836F]"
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

            <h1 className="font-[family-name:var(--font-manrope)] text-[2.125rem] sm:text-5xl lg:text-[3.35rem] font-semibold tracking-[-0.025em] leading-[1.09] text-[#F5F3EC]">
              {hero.headlinePrefix}{" "}
              <span className="font-[family-name:var(--font-dm-serif)] italic font-normal text-[#DFDDD4]">
                {hero.headlineHighlight}
              </span>{" "}
              {hero.headlineMid}{" "}
              <span className="text-[#C7CBC2]">{hero.headlineEnd}</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base sm:text-lg leading-[1.7] text-[#B8BDB4]">
              {hero.supportingText}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={hero.primaryCta.href}
                className="group inline-flex h-12 items-center gap-2.5 bg-[#F5F3EC] px-6 text-sm font-medium tracking-[0.01em] text-[#171A18] transition-colors duration-200 hover:bg-[#E2DFD5] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#B77B61]"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="inline-flex h-12 items-center gap-2 border border-[#3B403B] bg-[#202320] px-6 text-sm font-medium tracking-[0.01em] text-[#F5F3EC] transition-colors duration-200 hover:border-[#77836F] hover:bg-[#262A26] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#77836F]"
              >
                <span>{hero.secondaryCta.label}</span>
              </a>
            </div>

            {/* Subtle Exploring Line */}
            <div className="mt-12 pt-6 border-t border-[#2A2E2A] flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <span className="font-mono text-xs tracking-[0.08em] uppercase text-[#8A9682]">
                {hero.exploringLabel}
              </span>
              <p className="text-sm text-[#D4D3CA] tracking-[0.01em]">
                {hero.exploringTopics.join("  ·  ")}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Editorial Developer Information Panel */}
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
            className="lg:col-span-5"
          >
            <aside
              aria-label="Developer profile summary"
              className="relative border border-[#2E332E] bg-[#202320] p-5 sm:p-7"
            >
              {/* Restrained corner registration ticks */}
              <span
                aria-hidden="true"
                className="absolute -top-px -left-px h-2.5 w-2.5 border-t border-l border-[#B77B61]"
              />
              <span
                aria-hidden="true"
                className="absolute -top-px -right-px h-2.5 w-2.5 border-t border-r border-[#B77B61]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-px -left-px h-2.5 w-2.5 border-b border-l border-[#77836F]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b border-r border-[#77836F]"
              />

              {/* Header Bar */}
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#2C312C]">
                <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#9AA692]">
                  DEVELOPER PROFILE / 001
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#A3A89E]">
                  {person.location}
                </span>
              </div>

              {/* Editorial Panel Statement */}
              <div className="py-5 border-b border-[#2C312C]">
                <p className="font-[family-name:var(--font-dm-serif)] italic text-2xl sm:text-[26px] leading-[1.25] text-[#F5F3EC]">
                  &ldquo;Ideas into practical digital experiences.&rdquo;
                </p>
              </div>

              {/* Current Focus */}
              <div className="py-5 border-b border-[#2C312C]">
                <span className="block font-mono text-[10px] tracking-[0.16em] uppercase text-[#9DA39A] mb-3.5">
                  CURRENT FOCUS
                </span>
                <ul className="space-y-2.5">
                  {currentFocusItems.map((item) => (
                    <li
                      key={item.index}
                      className="flex items-center gap-3 text-sm"
                    >
                      <span className="font-mono text-xs text-[#C78A70]">
                        {item.index}
                      </span>
                      <span className="text-[#56634F]" aria-hidden="true">
                        —
                      </span>
                      <span className="font-medium text-[#E5E3DA]">
                        {item.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Featured Project Callout */}
              <div className="py-5 border-b border-[#2C312C]">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#9DA39A]">
                    FEATURED PROJECT
                  </span>
                  <a
                    href="#projects"
                    aria-label="View MedIntel AI featured project in Selected Works"
                    className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.12em] uppercase text-[#D49B82] hover:text-[#F5F3EC] transition-colors"
                  >
                    <span>VIEW</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>

                <div className="border border-[#2C312C] bg-[#171A18] p-4">
                  <p className="font-[family-name:var(--font-manrope)] text-base font-semibold text-[#F5F3EC]">
                    MedIntel AI
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#B8BDB4]">
                    Pharmaceutical Complaint Management System.
                  </p>
                  <div className="mt-3 pt-3 border-t border-[#262A26] flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs">
                    <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#9AA692]">
                      Technology:
                    </span>
                    <span className="font-mono text-[11px] text-[#DFDDD4]">
                      FastAPI · React · LangGraph · Groq
                    </span>
                  </div>
                </div>
              </div>

              {/* Currently Exploring */}
              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.16em] uppercase text-[#9DA39A]">
                    CURRENTLY EXPLORING
                  </span>
                  <p className="mt-1 font-mono text-xs text-[#D4D3CA]">
                    Next.js · Solidity · Blockchain
                  </p>
                </div>

                <div
                  className="flex items-center gap-1.5 self-end sm:self-center"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-4 bg-[#77836F]" />
                  <span className="h-1.5 w-4 bg-[#B77B61]" />
                  <span className="h-1.5 w-4 bg-[#F5F3EC]" />
                </div>
              </div>
            </aside>
          </motion.div>
        </div>

        {/* Elegant transition cue to Section 03 */}
        <div className="mt-16 flex items-center justify-between border-t border-[#262A26] pt-6">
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
