"use client";

import { motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { AbilityCard3D } from "./AbilityCard3D";
import { AmbientBackground } from "./AmbientBackground";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { SkillIcon } from "./SkillIcon";

/**
 * Displays verified skill categories grouped across Programming, Frontend, Database,
 * Platforms and Tools, and Data and Testing alongside the 3D flippable Ability Card.
 */
export function Skills() {
  const { skills } = portfolioData;
  const groups = skills.groups;
  const prefersReducedMotion = useReducedMotion();

  const groupAccents = [
    "border-t-2 border-t-[#183B3A]",
    "border-t-2 border-t-[#CC735B]",
    "border-t-2 border-t-[#D5A64D]",
    "border-t-2 border-t-[#9AA985]",
    "border-t-2 border-t-[#D9A59B]",
  ];

  return (
    <section
      id="skills"
      className="relative overflow-x-clip bg-[var(--surface-paper)] border-y border-[var(--border-hairline)] py-20 sm:py-28 transition-colors duration-300"
    >
      <AmbientBackground variant="skills" />
      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number={skills.sectionNumber}
            label={skills.sectionLabel}
            title={skills.heading}
            subtitle={skills.subtitle}
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
          {/* Left Sticky Interactive 3D Flippable Ability Card */}
          <Reveal delay={0.05} className="lg:col-span-5 lg:sticky lg:top-24">
            <AbilityCard3D />
          </Reveal>

          {/* Right Layered Architectural Skill Panels */}
          <div
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
            style={{ perspective: "1000px" }}
          >
            {groups.map((group, idx) => (
              <Reveal
                key={group.category}
                delay={0.05 * idx}
                className={
                  idx === groups.length - 1 ? "sm:col-span-2" : "sm:col-span-1"
                }
              >
                <motion.div
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { y: -4, rotateX: 1.5, rotateY: idx % 2 === 0 ? 1.5 : -1.5 }
                  }
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="relative h-full will-change-transform"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Layered Backplate for 3D Card Depth */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-xl border border-[var(--border-strong)]/55 bg-[var(--surface-recessed)]/80"
                  />

                  <div
                    className={`relative z-10 h-full rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-page)] p-5 sm:p-6 shadow-xs ${
                      groupAccents[idx % groupAccents.length]
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[var(--border-hairline)]">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[var(--accent-coral-ink)]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-[family-name:var(--font-manrope)] text-base font-bold text-[var(--ink-primary)]">
                          {group.category}
                        </h3>
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[var(--ink-muted)]">
                        {group.items.length}
                      </span>
                    </div>

                    <div
                      className={`mt-4 grid gap-2.5 ${
                        idx === groups.length - 1
                          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                          : "grid-cols-1"
                      }`}
                    >
                      {group.items.map((skill) => (
                        <div
                          key={skill}
                          className="group flex items-center gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-paper)] px-3 py-2.5 text-sm font-medium text-[var(--ink-secondary)] shadow-[0_2px_0_0_var(--border-hairline)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-coral)] hover:text-[var(--ink-primary)]"
                        >
                          <SkillIcon skill={skill} />
                          <span className="leading-snug">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
