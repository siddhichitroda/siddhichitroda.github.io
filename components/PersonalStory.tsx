"use client";

import { BookOpen, Briefcase, GraduationCap, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { AmbientBackground } from "./AmbientBackground";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

/**
 * Interactive chronological & thematic personal journey showcasing Siddhi's real education,
 * Creo Elements LLP internship, project builds, and ongoing explorations.
 */
export function PersonalStory() {
  const { personalStory, education } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const cards = personalStory.milestones.map((m) =>
      document.getElementById(`story-milestone-${m.index}`)
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(
              entry.target.getAttribute("data-story-index") ?? "0"
            );
            setActiveIndex(idx);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    cards.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [personalStory.milestones]);

  const activeMilestone =
    personalStory.milestones[activeIndex] ?? personalStory.milestones[0];

  const handleJump = (index: number, milestoneId: string) => {
    setActiveIndex(index);
    const el = document.getElementById(milestoneId);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section
      id="story"
      className="relative overflow-x-clip bg-[var(--surface-paper)] border-y border-[var(--border-hairline)] py-20 sm:py-28 transition-colors duration-300"
    >
      <AmbientBackground variant="experience" />
      {/* Preserve direct #experience, #about, and #education anchor compatibility */}
      <span id="about" className="sr-only" />
      <span id="experience" className="sr-only" />
      <span id="education" className="sr-only" />

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Chapter Counter & Academic Credential Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <Reveal>
              <SectionHeader
                number={personalStory.sectionNumber}
                label={personalStory.sectionLabel}
                title={personalStory.heading}
                subtitle={personalStory.subtitle}
              />
            </Reveal>

            {/* Interactive Timeline Chapter Monitor */}
            <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-page)] p-5 sm:p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border-hairline)]">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                  Active Chapter
                </span>
                <span className="font-mono text-xs font-semibold text-[var(--accent-coral-ink)]">
                  {activeMilestone.index} /{" "}
                  {String(personalStory.milestones.length).padStart(2, "0")}
                </span>
              </div>

              <p className="font-[family-name:var(--font-dm-serif)] text-2xl sm:text-3xl text-[var(--ink-primary)]">
                {activeMilestone.period}
              </p>
              <p className="mt-1 text-sm font-medium text-[var(--accent-olive)]">
                {activeMilestone.title}
              </p>

              {/* Quick Chapter Step Buttons */}
              <div className="mt-5 grid grid-cols-4 gap-2">
                {personalStory.milestones.map((m, idx) => (
                  <button
                    key={m.index}
                    type="button"
                    onClick={() =>
                      handleJump(idx, `story-milestone-${m.index}`)
                    }
                    className={`rounded-lg border py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                      idx === activeIndex
                        ? "border-[var(--accent-coral)] bg-[var(--ink-primary)] text-[var(--surface-page)]"
                        : "border-[var(--border-hairline)] bg-[var(--surface-paper)] text-[var(--ink-muted)] hover:border-[var(--accent-coral)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {m.index}
                  </button>
                ))}
              </div>
            </div>

            {/* Verified Academic Dossier Summary */}
            <div className="rounded-2xl border border-[var(--border-hairline)] border-t-2 border-t-[var(--accent-olive)] bg-[var(--surface-page)] p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--accent-olive)]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Academic Foundation</span>
                </span>
                <span className="font-mono text-[11px] font-semibold text-[var(--accent-coral-ink)]">
                  {education.result} Score
                </span>
              </div>
              <p className="font-[family-name:var(--font-manrope)] text-base font-bold text-[var(--ink-primary)]">
                {education.degree}
              </p>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                {education.college} · Class of {education.year}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-coral)]" aria-hidden="true" />
                <span>{education.location}</span>
              </p>
            </div>
          </div>

          {/* Right Vertical Interactive Timeline Rail */}
          <div className="lg:col-span-7 relative pl-6 sm:pl-9 border-l-2 border-[var(--border-strong)] space-y-8">
            {personalStory.milestones.map((milestone, idx) => {
              const isCurrent = idx === activeIndex;
              const Icon =
                idx === 0
                  ? GraduationCap
                  : idx === 1
                  ? Briefcase
                  : BookOpen;

              return (
                <Reveal key={milestone.index} delay={0.05 * idx}>
                  <article
                    id={`story-milestone-${milestone.index}`}
                    data-story-index={idx}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`relative rounded-2xl border p-6 sm:p-7 transition-all duration-300 ${
                      isCurrent
                        ? "border-[var(--accent-coral)] bg-[var(--surface-page)] shadow-[0_18px_38px_-22px_rgba(24,59,58,0.24)]"
                        : "border-[var(--border-hairline)] bg-[var(--surface-page)]/85 hover:border-[var(--border-strong)]"
                    }`}
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[33px] sm:-left-[45px] top-7 h-4 w-4 rounded-full border-2 transition-colors ${
                        isCurrent
                          ? "border-[var(--accent-coral)] bg-[var(--accent-coral)]"
                          : "border-[var(--border-strong)] bg-[var(--surface-paper)]"
                      }`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border-hairline)]">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-paper)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent-coral-ink)]">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{milestone.category}</span>
                      </span>
                      <span className="font-mono text-xs tracking-[0.08em] uppercase text-[var(--ink-muted)]">
                        {milestone.period}
                      </span>
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-manrope)] text-xl sm:text-2xl font-bold tracking-[-0.015em] text-[var(--ink-primary)]">
                      {milestone.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs tracking-[0.04em] text-[var(--accent-olive)]">
                      {milestone.organization}
                    </p>

                    <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                      {milestone.description}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-[var(--border-hairline)]">
                      {milestone.highlights.map((item, i) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed text-[var(--ink-secondary)]"
                        >
                          <span className="font-mono text-[10px] font-semibold text-[var(--accent-coral-ink)] mt-0.5 shrink-0">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
