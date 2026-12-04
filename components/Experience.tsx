import { portfolioData } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Experience() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      className="bg-[var(--surface-paper)] border-y border-[var(--border-hairline)] py-20 sm:py-28 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number={experience.sectionNumber}
            label={experience.sectionLabel}
            title={experience.heading}
          />
        </Reveal>

        <div className="mt-14">
          {experience.items.map((item) => (
            <Reveal key={`${item.company}-${item.duration}`} delay={0.08}>
              <div className="relative pl-8 sm:pl-10 border-l border-[var(--border-strong)]">
                {/* Timeline marker node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 bg-[var(--accent-olive)] ring-4 ring-[var(--surface-paper)]"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pb-2">
                  {/* Timeline Metadata */}
                  <div className="lg:col-span-4">
                    <span className="inline-block font-mono text-xs tracking-[0.1em] uppercase text-[var(--accent-terracotta-ink)]">
                      {item.duration}
                    </span>
                    <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-xl font-semibold text-[var(--ink-primary)]">
                      {item.company}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">
                      Internship Experience
                    </p>
                  </div>

                  {/* Role Details & Responsibilities */}
                  <div className="lg:col-span-8">
                    <div className="border border-[var(--border-hairline)] bg-[var(--surface-page)] p-6 sm:p-8">
                      <h4 className="font-[family-name:var(--font-manrope)] text-lg sm:text-xl font-semibold text-[var(--ink-primary)]">
                        {item.position}
                      </h4>
                      <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                        {item.description}
                      </p>

                      <div className="mt-6 pt-6 border-t border-[var(--border-hairline)]">
                        <h5 className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink-muted)] mb-4">
                          Key Responsibilities
                        </h5>
                        <ul className="space-y-3">
                          {item.responsibilities.map((task, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-3 shrink-0 bg-[var(--accent-sage)]"
                              />
                              <span>{task}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
