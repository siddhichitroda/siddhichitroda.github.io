import { Compass } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function LearningJourney() {
  const { learningJourney } = portfolioData;

  return (
    <section
      id="learning"
      className="bg-[var(--surface-muted)] py-20 sm:py-28 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal>
            <SectionHeader
              number={learningJourney.sectionNumber}
              label={learningJourney.sectionLabel}
              title={learningJourney.heading}
              subtitle={learningJourney.subtitle}
            />
          </Reveal>

          <Reveal delay={0.06}>
            <div className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--surface-paper)] px-3.5 py-2 shrink-0 self-start md:self-auto">
              <Compass
                className="h-3.5 w-3.5 text-[var(--accent-olive)]"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--ink-secondary)]">
                {learningJourney.statusNote}
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {learningJourney.interests.map((interest, idx) => (
            <Reveal key={interest.index} delay={0.08 * idx}>
              <div className="flex h-full flex-col justify-between border-t-2 border-[var(--accent-sage)] bg-[var(--surface-paper)] p-6 sm:p-7 border-x border-b border-x-[var(--border-hairline)] border-b-[var(--border-hairline)]">
                <div>
                  <span className="font-mono text-xs tracking-[0.14em] text-[var(--accent-terracotta-ink)]">
                    {interest.index} / EXPLORING
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-manrope)] text-lg sm:text-xl font-semibold leading-snug text-[var(--ink-primary)]">
                    {interest.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {interest.note}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
