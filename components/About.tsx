import { portfolioData } from "@/data/portfolio";
import { AmbientBackground } from "./AmbientBackground";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function About() {
  const { about, person } = portfolioData;

  return (
    <section
      id="about"
      className="relative bg-[var(--surface-page)] py-20 sm:py-28 transition-colors duration-300"
    >
      <AmbientBackground variant="about" />
      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky/Editorial Column */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-24">
            <SectionHeader
              number={about.sectionNumber}
              label={about.sectionLabel}
              title={about.heading}
            />
            <div className="mt-8 border-t border-[var(--border-hairline)] pt-5 flex flex-col gap-1.5">
              <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                Location
              </span>
              <span className="text-sm font-medium text-[var(--ink-primary)]">
                {person.location}
              </span>
            </div>
          </Reveal>

          {/* Right Narrative & Highlights Column */}
          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              <div className="space-y-5 max-w-2xl">
                {about.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? "font-[family-name:var(--font-manrope)] text-xl sm:text-[22px] font-medium leading-[1.5] text-[var(--ink-primary)]"
                        : "text-base sm:text-[17px] leading-[1.75] text-[var(--ink-secondary)]"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Three Editorial Highlight Areas */}
            <Reveal delay={0.16}>
              <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-8">
                {about.highlights.map((item) => (
                  <div
                    key={item.index}
                    className="border-t border-[var(--border-strong)] pt-5"
                  >
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className="font-mono text-xs text-[var(--accent-terracotta-ink)]">
                        {item.index}
                      </span>
                      <span className="text-[var(--border-strong)]" aria-hidden="true">
                        —
                      </span>
                      <span className="font-mono text-xs tracking-[0.1em] uppercase text-[var(--ink-muted)]">
                        {item.label}
                      </span>
                    </div>
                    <p className="font-[family-name:var(--font-manrope)] text-sm sm:text-[15px] font-medium leading-snug text-[var(--ink-primary)]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
