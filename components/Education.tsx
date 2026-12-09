import { GraduationCap, MapPin } from "lucide-react";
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
      <div className="mx-auto max-w-[1080px] px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number={education.sectionNumber}
            label={education.sectionLabel}
            title={education.heading}
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 border border-[var(--border-hairline)] border-t-2 border-t-[var(--accent-sage)] bg-[var(--surface-page)]">
            {/* Academic Dossier Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-3.5 bg-[var(--surface-recessed)] border-b border-[var(--border-hairline)]">
              <div className="flex items-center gap-2.5">
                <GraduationCap
                  className="h-4 w-4 text-[var(--accent-olive)]"
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink-secondary)]">
                  Academic Record
                </span>
              </div>
              <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--accent-olive)]">
                Class of {education.year}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Degree & College */}
              <div className="lg:col-span-7 p-6 sm:p-9 border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] flex flex-col justify-between">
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
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[var(--accent-terracotta-ink)]"
                    aria-hidden="true"
                  />
                  <span>{education.location}</span>
                </div>
              </div>

              {/* Academic Highlights */}
              <div className="lg:col-span-5 grid grid-cols-2 divide-x divide-[var(--border-hairline)]">
                <div className="p-5 sm:p-8 flex flex-col justify-between">
                  <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                    Graduation Year
                  </span>
                  <div className="mt-6 sm:mt-8">
                    <p className="font-[family-name:var(--font-dm-serif)] text-4xl sm:text-5xl text-[var(--ink-primary)]">
                      {education.year}
                    </p>
                    <p className="mt-2 font-mono text-[10px] tracking-[0.1em] uppercase text-[var(--ink-muted)]">
                      Completed
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-8 flex flex-col justify-between bg-[var(--surface-muted)]">
                  <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                    Academic Result
                  </span>
                  <div className="mt-6 sm:mt-8">
                    <p className="font-[family-name:var(--font-dm-serif)] text-4xl sm:text-5xl text-[var(--accent-terracotta-ink)]">
                      {education.result}
                    </p>
                    <p className="mt-2 font-mono text-[10px] tracking-[0.1em] uppercase text-[var(--accent-olive)]">
                      Aggregate Score
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
