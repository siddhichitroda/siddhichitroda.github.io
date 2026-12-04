import { portfolioData } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Certifications() {
  const { certifications } = portfolioData;

  return (
    <section
      id="certifications"
      className="bg-[var(--surface-page)] py-20 sm:py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-4">
            <SectionHeader
              number={certifications.sectionNumber}
              label={certifications.sectionLabel}
              title={certifications.heading}
            />
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[var(--border-hairline)]">
              {certifications.items.map((cert, index) => (
                <div
                  key={cert}
                  className="flex items-baseline gap-4 border-r border-b border-[var(--border-hairline)] bg-[var(--surface-paper)] px-5 py-4 transition-colors duration-200 hover:bg-[var(--surface-muted)]"
                >
                  <span className="font-mono text-xs text-[var(--accent-terracotta-ink)] shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm sm:text-[15px] font-medium text-[var(--ink-primary)] leading-snug">
                    {cert}
                  </span>
                </div>
              ))}
              {/* Clean filler cell when odd count on 2-column grid */}
              {certifications.items.length % 2 !== 0 && (
                <div
                  aria-hidden="true"
                  className="hidden sm:flex items-center justify-end border-r border-b border-[var(--border-hairline)] bg-[var(--surface-page)] px-5 py-4 font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--ink-muted)]"
                >
                  Continuous Study
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
