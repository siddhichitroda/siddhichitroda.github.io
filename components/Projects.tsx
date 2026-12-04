import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

function ProjectVisual({
  src,
  alt,
  sizes,
  caption,
}: {
  src: string;
  alt: string;
  sizes: string;
  caption?: string;
}) {
  return (
    <div className="group/shot">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[var(--border-hairline)] bg-[var(--surface-muted)] transition-colors duration-300 group-hover/shot:border-[var(--accent-sage)]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-500 ease-out group-hover/shot:scale-[1.02]"
        />
      </div>
      {caption && (
        <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
          <span>{caption}</span>
        </div>
      )}
    </div>
  );
}

export function Projects() {
  const { projects } = portfolioData;
  const [featuredProject, ...secondaryProjects]: ProjectItem[] =
    projects.items;

  return (
    <section
      id="projects"
      className="bg-[var(--surface-page)] py-20 sm:py-28 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number={projects.sectionNumber}
            label={projects.sectionLabel}
            title={projects.heading}
            subtitle={projects.subtitle}
          />
        </Reveal>

        {/* Project 01 — Featured Flagship Split Showcase */}
        {featuredProject && (
          <Reveal delay={0.08} className="mt-14">
            <article className="group grid grid-cols-1 lg:grid-cols-12 border border-[var(--border-hairline)] bg-[var(--surface-paper)] transition-colors duration-300 hover:border-[var(--border-strong)]">
              <div className="lg:col-span-6 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] flex flex-col justify-center gap-4 bg-[var(--surface-muted)]/40">
                {featuredProject.previewImage && (
                  <ProjectVisual
                    src={featuredProject.previewImage}
                    alt={
                      featuredProject.previewAlt ??
                      `${featuredProject.title} primary dashboard screenshot`
                    }
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    caption="01 / Dashboard & AI Assistant"
                  />
                )}
                {featuredProject.secondaryPreviewImage && (
                  <ProjectVisual
                    src={featuredProject.secondaryPreviewImage}
                    alt={
                      featuredProject.secondaryPreviewAlt ??
                      `${featuredProject.title} complaint intake interface screenshot`
                    }
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    caption="02 / Complaint Intake Interface"
                  />
                )}
              </div>

              <div className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tracking-[0.14em] uppercase text-[var(--accent-terracotta-ink)]">
                      {featuredProject.number} / {featuredProject.category}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-olive)]">
                      Featured
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-manrope)] text-2xl sm:text-[26px] font-semibold tracking-[-0.015em] leading-[1.25] text-[var(--ink-primary)]">
                    {featuredProject.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                    {featuredProject.description}
                  </p>

                  {featuredProject.details && (
                    <ul className="mt-5 space-y-2 border-t border-[var(--border-hairline)] pt-5">
                      {featuredProject.details.map((detail, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-muted)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-2.5 shrink-0 bg-[var(--accent-sage)]"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-7 pt-5 border-t border-[var(--border-hairline)] flex flex-col gap-5">
                  {featuredProject.technologies && (
                    <div className="flex flex-wrap gap-2">
                      {featuredProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--border-hairline)] bg-[var(--surface-page)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {featuredProject.githubUrl && (
                    <div>
                      <a
                        href={featuredProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${featuredProject.title} repository on GitHub (opens in a new tab)`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--accent-terracotta-ink)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-sage)]"
                      >
                        <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                        <span>View Repository on GitHub</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Projects 02 & 03 — Distinct Asymmetric Presentations */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {secondaryProjects.map((project, idx) => (
            <Reveal
              key={project.id}
              delay={0.12 + idx * 0.06}
              className={idx === 0 ? "lg:col-span-7" : "lg:col-span-5"}
            >
              <article className="group flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-5 sm:p-7 transition-colors duration-300 hover:border-[var(--border-strong)]">
                <div>
                  {project.previewImage && (
                    <ProjectVisual
                      src={project.previewImage}
                      alt={
                        project.previewAlt ??
                        `${project.title} application screenshot`
                      }
                      sizes={
                        idx === 0
                          ? "(max-width: 1024px) 100vw, 58vw"
                          : "(max-width: 1024px) 100vw, 42vw"
                      }
                    />
                  )}

                  <div className="mt-6 flex items-center gap-3">
                    <span className="font-mono text-xs tracking-[0.14em] uppercase text-[var(--accent-terracotta-ink)]">
                      {project.number} / {project.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-[family-name:var(--font-manrope)] text-xl sm:text-2xl font-semibold tracking-[-0.015em] leading-[1.3] text-[var(--ink-primary)]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[var(--border-hairline)] flex flex-col gap-4">
                  {project.technologies && (
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--border-hairline)] bg-[var(--surface-page)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {project.githubUrl && (
                    <div>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} repository on GitHub (opens in a new tab)`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--accent-terracotta-ink)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-sage)]"
                      >
                        <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                        <span>View Repository on GitHub</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
