import { Briefcase, Calendar } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { AmbientBackground } from "./AmbientBackground";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Experience() {
  const { experience } = portfolioData;
  const internshipTools = [
    "WordPress",
    "WooCommerce",
    "HTML",
    "CSS",
    "Bootstrap",
    "JavaScript",
  ];

  return (
    <section
      id="experience"
      className="relative bg-[var(--surface-paper)] border-y border-[var(--border-hairline)] py-20 sm:py-28 transition-colors duration-300"
    >
      <AmbientBackground variant="experience" />
      <div className="relative z-10 mx-auto max-w-[1080px] px-6 lg:px-8">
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
              <div className="relative pl-8 sm:pl-12 border-l-2 border-[var(--border-strong)]">
                {/* Architectural timeline marker node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--accent-terracotta)] bg-[var(--surface-paper)]"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pb-2">
                  {/* Timeline Metadata Column */}
                  <div className="lg:col-span-4">
                    <div className="inline-flex items-center gap-2 border border-[var(--border-hairline)] bg-[var(--surface-page)] px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] uppercase text-[var(--accent-terracotta-ink)]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.duration}</span>
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-manrope)] text-xl sm:text-2xl font-semibold text-[var(--ink-primary)]">
                      {item.company}
                    </h3>
                    <div className="mt-1.5 flex items-center gap-2 text-sm text-[var(--ink-muted)]">
                      <Briefcase className="h-3.5 w-3.5 text-[var(--accent-olive)]" aria-hidden="true" />
                      <span>Internship Experience</span>
                    </div>
                  </div>

                  {/* Role Details & Responsibilities Card */}
                  <div className="lg:col-span-8">
                    <div className="border border-[var(--border-hairline)] border-t-2 border-t-[var(--accent-olive)] bg-[var(--surface-page)] p-6 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h4 className="font-[family-name:var(--font-manrope)] text-lg sm:text-xl font-semibold text-[var(--ink-primary)]">
                          {item.position}
                        </h4>
                        <span className="font-mono text-[10px] tracking-[0.14em] uppercase border border-[var(--border-hairline)] bg-[var(--surface-paper)] px-2.5 py-1 text-[var(--accent-olive)]">
                          On-Site / Practical
                        </span>
                      </div>

                      <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                        {item.description}
                      </p>

                      {/* Recessed Key Responsibilities Ledger */}
                      <div className="mt-6 border border-[var(--border-hairline)] bg-[var(--surface-recessed)] p-5">
                        <h5 className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)] mb-4">
                          Key Responsibilities
                        </h5>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {item.responsibilities.map((task, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                            >
                              <span className="font-mono text-[11px] text-[var(--accent-terracotta-ink)] shrink-0 mt-0.5">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span>{task}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Verified Tools Used */}
                      <div className="mt-5 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)] mr-1">
                          Stack:
                        </span>
                        {internshipTools.map((tool) => (
                          <span
                            key={tool}
                            className="border border-[var(--border-hairline)] bg-[var(--surface-paper)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                          >
                            {tool}
                          </span>
                        ))}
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
