import { portfolioData } from "@/data/portfolio";
import { AmbientBackground } from "./AmbientBackground";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { SkillIcon } from "./SkillIcon";

export function Skills() {
  const { skills } = portfolioData;
  const groups = skills.groups;

  const groupLayouts = [
    {
      span: "md:col-span-6",
      accent: "border-t-2 border-t-[var(--accent-terracotta)]",
      grid: "grid-cols-1 sm:grid-cols-2",
    },
    {
      span: "md:col-span-6",
      accent: "border-t-2 border-t-[var(--accent-sage)]",
      grid: "grid-cols-1 sm:grid-cols-2",
    },
    {
      span: "md:col-span-7",
      accent: "border-t-2 border-t-[var(--accent-olive)]",
      grid: "grid-cols-1 sm:grid-cols-2",
    },
    {
      span: "md:col-span-5",
      accent: "border-t-2 border-t-[var(--border-strong)]",
      grid: "grid-cols-1",
    },
    {
      span: "md:col-span-12",
      accent: "border-t-2 border-t-[var(--accent-sage)]",
      grid: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    },
  ];

  return (
    <section
      id="skills"
      className="relative bg-[var(--surface-paper)] border-y border-[var(--border-hairline)] py-20 sm:py-28 transition-colors duration-300"
    >
      <AmbientBackground variant="skills" />
      <div className="relative z-10 mx-auto max-w-[1080px] px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number={skills.sectionNumber}
            label={skills.sectionLabel}
            title={skills.heading}
            subtitle={skills.subtitle}
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-6">
          {groups.map((group, idx) => {
            const layout = groupLayouts[idx] ?? {
              span: "md:col-span-6",
              accent: "border-t-2 border-t-[var(--accent-sage)]",
              grid: "grid-cols-1 sm:grid-cols-2",
            };

            return (
              <Reveal
                key={group.category}
                delay={0.05 * idx}
                className={layout.span}
              >
                <div
                  className={`h-full border border-[var(--border-hairline)] bg-[var(--surface-page)] p-6 ${layout.accent}`}
                >
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-[var(--accent-terracotta-ink)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-[family-name:var(--font-manrope)] text-sm sm:text-base font-semibold text-[var(--ink-primary)]">
                        {group.category}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                      {group.items.length} {group.items.length === 1 ? "Item" : "Items"}
                    </span>
                  </div>

                  <div className={`mt-4 grid gap-3 ${layout.grid}`}>
                    {group.items.map((skill) => (
                      <div
                        key={skill}
                        className="group flex items-center gap-2.5 border border-[var(--border-hairline)] bg-[var(--surface-paper)] px-3 py-2.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors duration-200 hover:border-[var(--accent-sage)] hover:text-[var(--ink-primary)]"
                      >
                        <SkillIcon skill={skill} />
                        <span className="leading-snug">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
