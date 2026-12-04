import { portfolioData } from "@/data/portfolio";
import { AmbientBackground } from "./AmbientBackground";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { SkillIcon } from "./SkillIcon";

export function Skills() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="relative bg-[var(--surface-paper)] border-y border-[var(--border-hairline)] py-20 sm:py-28 transition-colors duration-300"
    >
      <AmbientBackground variant="skills" />
      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number={skills.sectionNumber}
            label={skills.sectionLabel}
            title={skills.heading}
            subtitle={skills.subtitle}
          />
        </Reveal>

        <div className="mt-14 border-t border-[var(--border-strong)]">
          {skills.groups.map((group, idx) => (
            <Reveal key={group.category} delay={0.04 * idx}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 border-b border-[var(--border-hairline)] items-baseline">
                <div className="md:col-span-4 flex items-center gap-3">
                  <span className="font-mono text-xs text-[var(--accent-terracotta-ink)]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-mono text-xs sm:text-[13px] tracking-[0.14em] uppercase font-medium text-[var(--ink-primary)]">
                    {group.category}
                  </h3>
                </div>

                <div className="md:col-span-8 flex flex-wrap gap-3">
                  {group.items.map((skill) => (
                    <div
                      key={skill}
                      className="group inline-flex items-center gap-3 border border-[var(--border-hairline)] bg-[var(--surface-page)] px-4 py-2.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors duration-200 hover:border-[var(--accent-sage)] hover:text-[var(--ink-primary)]"
                    >
                      <SkillIcon skill={skill} />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
