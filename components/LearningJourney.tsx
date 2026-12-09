import { Compass } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { AmbientBackground } from "./AmbientBackground";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function LearningJourney() {
  const { learningJourney } = portfolioData;

  const stageTopAccents = [
    "border-t-2 border-t-[var(--accent-sage)]",
    "border-t-2 border-t-[var(--accent-terracotta)]",
    "border-t-2 border-t-[var(--accent-olive)]",
  ];

  const dotColors = [
    "bg-[var(--accent-sage)]",
    "bg-[var(--accent-terracotta)]",
    "bg-[var(--accent-olive)]",
  ];

  return (
    <section
      id="learning"
      className="relative bg-[var(--surface-muted)] py-20 sm:py-28 transition-colors duration-300"
    >
      <AmbientBackground variant="learning" />

      <div className="relative z-10 mx-auto max-w-[1080px] px-6 lg:px-8">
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

        {/* Connected 3-Stage Roadmap */}
        <div className="relative mt-14">
          {/* Horizontal dashed connector rail across stages on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-3.5 left-[16.66%] right-[16.66%] h-px border-t border-dashed border-[var(--border-strong)]"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {learningJourney.interests.map((interest, idx) => (
              <Reveal key={interest.index} delay={0.08 * idx} className="h-full">
                <div className="flex h-full flex-col">
                  {/* Roadmap Stage Node */}
                  <div className="relative z-10 mb-5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--surface-paper)] px-3 py-1 font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink-primary)]">
                      <span
                        className={`h-2 w-2 rounded-full ${dotColors[idx % dotColors.length]}`}
                        aria-hidden="true"
                      />
                      STAGE {interest.index}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                      Exploring
                    </span>
                  </div>

                  {/* Stage Card */}
                  <div
                    className={`flex flex-1 flex-col justify-between border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-6 sm:p-7 transition-colors duration-200 hover:border-[var(--border-strong)] ${stageTopAccents[idx % stageTopAccents.length]}`}
                  >
                    <div>
                      <h3 className="font-[family-name:var(--font-manrope)] text-lg sm:text-xl font-semibold leading-snug text-[var(--ink-primary)]">
                        {interest.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                        {interest.note}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--accent-olive)]">
                      <span>Focus {interest.index}</span>
                      <span>Active Exploration</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
