import { portfolioData } from "@/data/portfolio";
import { AmbientBackground } from "./AmbientBackground";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function About() {
  const { about, person, education } = portfolioData;

  const accentTopBorders = [
    "border-t-2 border-t-[var(--accent-olive)]",
    "border-t-2 border-t-[var(--accent-terracotta)]",
    "border-t-2 border-t-[var(--accent-sage)]",
  ];

  return (
    <section
      id="about"
      className="relative bg-[var(--surface-page)] py-20 sm:py-28 transition-colors duration-300"
    >
      <AmbientBackground variant="about" />
      <div className="relative z-10 mx-auto max-w-[1080px] px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Left Sticky Editorial Column */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-24">
            <SectionHeader
              number={about.sectionNumber}
              label={about.sectionLabel}
              title={about.heading}
            />

            {/* Framed Editorial Snapshot Ledger */}
            <dl className="mt-8 border border-[var(--border-hairline)] bg-[var(--surface-paper)] divide-y divide-[var(--border-hairline)]">
              <div className="px-4 py-3 flex items-center justify-between gap-3">
                <dt className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                  Degree
                </dt>
                <dd className="text-xs font-semibold text-[var(--ink-primary)] text-right">
                  B.Sc. IT ({education.year})
                </dd>
              </div>
              <div className="px-4 py-3 flex items-center justify-between gap-3">
                <dt className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                  College
                </dt>
                <dd className="text-xs font-medium text-[var(--ink-secondary)] text-right">
                  Nagindas Khandwala College
                </dd>
              </div>
              <div className="px-4 py-3 flex items-center justify-between gap-3">
                <dt className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                  Location
                </dt>
                <dd className="text-xs font-medium text-[var(--ink-primary)] text-right">
                  {person.location}
                </dd>
              </div>
            </dl>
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
                        ? "font-[family-name:var(--font-dm-serif)] text-2xl sm:text-[26px] leading-[1.42] text-[var(--ink-primary)]"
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
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {about.highlights.map((item, idx) => (
                  <div
                    key={item.index}
                    className={`border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-5 ${accentTopBorders[idx % accentTopBorders.length]}`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xs tracking-[0.1em] uppercase text-[var(--ink-muted)]">
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-[var(--accent-terracotta-ink)]">
                        {item.index}
                      </span>
                    </div>
                    <p className="font-[family-name:var(--font-manrope)] text-sm sm:text-[15px] font-semibold leading-snug text-[var(--ink-primary)]">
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
