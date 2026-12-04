import { MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Education() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      className="bg-[var(--surface-paper)] border-y border-[var(--border-hairline)] py-20 sm:py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number={education.sectionNumber}
            label={education.sectionLabel}
            title={education.heading}
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 border border-[var(--border-hairline)] bg-[var(--surface-page)]">
            {/* Degree & College */}
            <div className="lg:col-span-7 p-7 sm:p-10 border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] flex flex-col justify-between">
              <div>
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--accent-olive)]">
                  Undergraduate Degree
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-manrope)] text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] leading-[1.2] text-[var(--ink-primary)]">
                  {education.degree}
                </h3>
                <p className="mt-3 text-base sm:text-lg font-medium text-[var(--ink-secondary)]">
                  {education.college}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[var(--border-hairline)] flex items-center gap-2 text-sm text-[var(--ink-muted)]">
                <MapPin className="h-4 w-4 text-[var(--accent-terracotta-ink)]" aria-hidden="true" />
                <span>{education.location}</span>
              </div>
            </div>

            {/* Academic Highlights */}
            <div className="lg:col-span-5 grid grid-cols-2 divide-x divide-[var(--border-hairline)]">
              <div className="p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
                <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                  Graduation Year
                </span>
                <p className="mt-6 sm:mt-8 font-[family-name:var(--font-dm-serif)] text-4xl sm:text-5xl text-[var(--ink-primary)]">
                  {education.year}
                </p>
              </div>

              <div className="p-5 sm:p-8 lg:p-10 flex flex-col justify-between bg-[var(--surface-muted)]">
                <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                  Academic Result
                </span>
                <p className="mt-6 sm:mt-8 font-[family-name:var(--font-dm-serif)] text-4xl sm:text-5xl text-[var(--accent-terracotta-ink)]">
                  {education.result}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
