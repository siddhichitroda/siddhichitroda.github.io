"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { AmbientBackground } from "./AmbientBackground";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { SkillIcon } from "./SkillIcon";

export function Skills() {
  const { skills } = portfolioData;
  const groups = skills.groups;
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const groupLayouts = [
    {
      span: "md:col-span-6",
      accent: "border-t-2 border-t-[var(--accent-terracotta)]",
      grid: "grid-cols-1 sm:grid-cols-2",
      depthShadow: "border-[var(--accent-terracotta)]/25",
    },
    {
      span: "md:col-span-6",
      accent: "border-t-2 border-t-[var(--accent-sage)]",
      grid: "grid-cols-1 sm:grid-cols-2",
      depthShadow: "border-[var(--accent-sage)]/25",
    },
    {
      span: "md:col-span-7",
      accent: "border-t-2 border-t-[var(--accent-olive)]",
      grid: "grid-cols-1 sm:grid-cols-2",
      depthShadow: "border-[var(--accent-olive)]/25",
    },
    {
      span: "md:col-span-5",
      accent: "border-t-2 border-t-[var(--border-strong)]",
      grid: "grid-cols-1",
      depthShadow: "border-[var(--border-strong)]/40",
    },
    {
      span: "md:col-span-12",
      accent: "border-t-2 border-t-[var(--accent-sage)]",
      grid: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
      depthShadow: "border-[var(--accent-sage)]/25",
    },
  ];

  const orbitalLabels = ["Core", "Frontend", "Databases", "Platforms", "QA & Data"];

  return (
    <section
      id="skills"
      className="relative bg-[var(--surface-paper)] border-y border-[var(--border-hairline)] py-20 sm:py-28 transition-colors duration-300"
    >
      <AmbientBackground variant="skills" />
      <div className="relative z-10 mx-auto max-w-[1080px] px-6 lg:px-8">
        {/* Top Row: Section Header + Interactive 2.5D Orbital Stack Constellation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          <Reveal className="lg:col-span-7">
            <SectionHeader
              number={skills.sectionNumber}
              label={skills.sectionLabel}
              title={skills.heading}
              subtitle={skills.subtitle}
            />
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="relative border border-[var(--border-hairline)] bg-[var(--surface-page)] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border-hairline)]">
                <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-[var(--ink-muted)]">
                  Orbital Capability Map
                </span>
                {selectedCategory ? (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(null)}
                    className="font-mono text-[10px] tracking-[0.1em] uppercase text-[var(--accent-terracotta-ink)] hover:underline cursor-pointer"
                  >
                    Show All
                  </button>
                ) : (
                  <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[var(--accent-olive)]">
                    5 Domains · 18 Tools
                  </span>
                )}
              </div>

              {/* 2.5D Perspective Orbital Visual */}
              <div
                className="relative mx-auto flex h-44 w-full max-w-[280px] items-center justify-center"
                style={{ perspective: "750px" }}
              >
                {/* Tilted Outer Ring */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-36 w-56 rounded-full border border-dashed border-[var(--accent-sage)]/55"
                  style={{ transform: "rotateX(56deg) rotateZ(-14deg)" }}
                />
                {/* Inner Ring */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-24 w-40 rounded-full border border-[var(--accent-terracotta)]/45"
                  style={{ transform: "rotateX(52deg) rotateZ(20deg)" }}
                />
                {/* Center Core Badge */}
                <div className="relative z-10 flex h-14 w-14 flex-col items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-paper)] shadow-sm">
                  <span className="font-mono text-[10px] font-semibold text-[var(--accent-terracotta-ink)]">
                    STACK
                  </span>
                  <span className="font-mono text-[9px] text-[var(--ink-muted)]">
                    18
                  </span>
                </div>

                {/* Floating Orbital Node Chips */}
                {groups.map((group, idx) => {
                  const positions = [
                    "top-1 left-2",
                    "top-2 right-2",
                    "bottom-3 right-0",
                    "bottom-1 left-1/2 -translate-x-1/2",
                    "bottom-5 left-0",
                  ];
                  const isActive = selectedCategory === group.category;
                  return (
                    <button
                      key={group.category}
                      type="button"
                      onClick={() =>
                        setSelectedCategory((prev) =>
                          prev === group.category ? null : group.category
                        )
                      }
                      aria-pressed={isActive}
                      className={`absolute z-20 flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] transition-all duration-200 cursor-pointer shadow-xs ${
                        positions[idx] ?? "top-0 left-0"
                      } ${
                        isActive
                          ? "border-[var(--accent-terracotta)] bg-[var(--ink-primary)] text-[var(--surface-page)] -translate-y-0.5"
                          : "border-[var(--border-strong)] bg-[var(--surface-paper)] text-[var(--ink-primary)] hover:border-[var(--accent-sage)] hover:-translate-y-0.5"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          idx % 2 === 0
                            ? "bg-[var(--accent-terracotta)]"
                            : "bg-[var(--accent-sage)]"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{orbitalLabels[idx] ?? group.category}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Layered 3D Perspective Panels & Floating Technology Chips */}
        <div
          className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-7"
          style={{ perspective: "1100px" }}
        >
          {groups.map((group, idx) => {
            const layout = groupLayouts[idx] ?? {
              span: "md:col-span-6",
              accent: "border-t-2 border-t-[var(--accent-sage)]",
              grid: "grid-cols-1 sm:grid-cols-2",
              depthShadow: "border-[var(--accent-sage)]/25",
            };

            const isFocused =
              selectedCategory === null || selectedCategory === group.category;

            return (
              <Reveal
                key={group.category}
                delay={0.05 * idx}
                className={layout.span}
              >
                <motion.div
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { y: -4, rotateX: 1.5, rotateY: idx % 2 === 0 ? 1 : -1 }
                  }
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className={`relative h-full transition-opacity duration-300 ${
                    isFocused ? "opacity-100" : "opacity-55"
                  }`}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Layered Architectural Backplate Sheet for Subtle 3D Depth */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 border bg-[var(--surface-recessed)]/70 ${layout.depthShadow}`}
                  />

                  <div
                    className={`relative z-10 h-full border border-[var(--border-hairline)] bg-[var(--surface-page)] p-6 shadow-xs transition-shadow duration-300 hover:shadow-[0_14px_30px_-18px_rgba(23,26,24,0.18)] ${layout.accent} ${
                      selectedCategory === group.category
                        ? "ring-1 ring-[var(--accent-terracotta)]"
                        : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-[var(--accent-terracotta-ink)]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-[family-name:var(--font-manrope)] text-sm sm:text-base font-semibold text-[var(--ink-primary)]">
                          {group.category}
                        </h3>
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                        {group.items.length}{" "}
                        {group.items.length === 1 ? "Item" : "Items"}
                      </span>
                    </div>

                    <div className={`mt-4 grid gap-3 ${layout.grid}`}>
                      {group.items.map((skill) => (
                        <div
                          key={skill}
                          className="group flex items-center gap-2.5 border border-[var(--border-hairline)] bg-[var(--surface-paper)] px-3 py-2.5 text-sm font-medium text-[var(--ink-secondary)] shadow-[0_2px_0_0_var(--border-hairline)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-sage)] hover:text-[var(--ink-primary)] hover:shadow-[0_6px_14px_-8px_rgba(23,26,24,0.2)]"
                        >
                          <SkillIcon skill={skill} />
                          <span className="leading-snug">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
