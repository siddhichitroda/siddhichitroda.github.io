import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { AmbientBackground } from "./AmbientBackground";
import { GitHubIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { TiltCard3D } from "./TiltCard3D";

function ProjectBrowserFrame({
  src,
  alt,
  sizes,
  routeLabel,
  caption,
}: {
  src: string;
  alt: string;
  sizes: string;
  routeLabel: string;
  caption?: string;
}) {
  return (
    <div className="group/shot relative" style={{ perspective: "900px" }}>
      {/* Offset 3D Backplate Depth Sheet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1.5 top-1.5 bottom-0 translate-y-1.5 rounded-sm border border-[var(--border-strong)]/60 bg-[var(--surface-recessed)]/75 transition-transform duration-300 group-hover/shot:translate-x-1 group-hover/shot:translate-y-2.5"
      />
      <div className="relative z-10 overflow-hidden rounded-sm border border-[var(--border-hairline)] bg-[var(--surface-paper)] shadow-[0_12px_26px_-18px_rgba(23,26,24,0.28)] dark:shadow-[0_14px_30px_-16px_rgba(0,0,0,0.6)] transition-all duration-300 ease-out group-hover/shot:-translate-y-1.5 group-hover/shot:[transform:rotateX(1.8deg)_rotateY(-1.2deg)] group-hover/shot:border-[var(--accent-sage)] group-hover/shot:shadow-[0_22px_38px_-18px_rgba(23,26,24,0.34)] dark:group-hover/shot:shadow-[0_24px_42px_-16px_rgba(0,0,0,0.72)]">
        {/* Studio Browser Frame Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--surface-recessed)] px-3 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-terracotta)]/75" />
            <span className="h-2 w-2 rounded-full bg-[var(--accent-sage)]/75" />
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          </div>
          <span className="font-mono text-[10px] tracking-[0.06em] text-[var(--ink-muted)] truncate">
            {routeLabel}
          </span>
        </div>

        {/* Aspect-Preserved Application Screenshot */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-muted)]">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            className="object-cover object-top transition-transform duration-500 ease-out group-hover/shot:scale-[1.03]"
          />
        </div>
      </div>
      {caption && (
        <div className="relative z-10 mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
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

  const secondaryRoutes = [
    "/smart_canteen/index.php",
    "/FOOD-DONATION/index.php",
  ];

  const secondaryTopAccents = [
    "border-t-2 border-t-[var(--accent-sage)]",
    "border-t-2 border-t-[var(--accent-terracotta)]",
  ];

  return (
    <section
      id="projects"
      className="relative bg-[var(--surface-page)] py-20 sm:py-28 transition-colors duration-300"
    >
      <AmbientBackground variant="projects" />
      <div className="relative z-10 mx-auto max-w-[1080px] px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number={projects.sectionNumber}
            label={projects.sectionLabel}
            title={projects.heading}
            subtitle={projects.subtitle}
          />
        </Reveal>

        {/* Project 01 — Featured Editorial 3D Case Study */}
        {featuredProject && (
          <Reveal delay={0.08} className="mt-14">
            <TiltCard3D maxTilt={2.2}>
              <article className="group relative border border-[var(--border-hairline)] border-t-2 border-t-[var(--accent-terracotta)] bg-[var(--surface-paper)] shadow-[0_18px_42px_-24px_rgba(23,26,24,0.2)] dark:shadow-[0_22px_46px_-22px_rgba(0,0,0,0.62)] transition-all duration-300 hover:border-[var(--accent-sage)]/80 hover:shadow-[0_28px_54px_-22px_rgba(23,26,24,0.26)] dark:hover:shadow-[0_28px_56px_-20px_rgba(0,0,0,0.75)]">
              {/* Case Study Ribbon */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--surface-recessed)] px-5 sm:px-7 py-3">
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--accent-terracotta-ink)]">
                  CASE STUDY {featuredProject.number} · {featuredProject.category}
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase border border-[var(--border-strong)] bg-[var(--surface-paper)] px-2.5 py-0.5 text-[var(--accent-olive)]">
                  Featured Project
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Gallery Column: Two Vertically Stacked Real Screenshots with Layered 3D Frames */}
                <div className="lg:col-span-6 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] flex flex-col justify-center gap-6 bg-[var(--surface-muted)]/45">
                  {featuredProject.previewImage && (
                    <ProjectBrowserFrame
                      src={featuredProject.previewImage}
                      alt={
                        featuredProject.previewAlt ??
                        `${featuredProject.title} application preview`
                      }
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      routeLabel="medintel-ai /dashboard"
                      caption="01 / Dashboard & AI Assistant"
                    />
                  )}
                  {featuredProject.secondaryPreviewImage && (
                    <ProjectBrowserFrame
                      src={featuredProject.secondaryPreviewImage}
                      alt={
                        featuredProject.secondaryPreviewAlt ??
                        `${featuredProject.title} complaint intake view`
                      }
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      routeLabel="medintel-ai /new-complaint"
                      caption="02 / Complaint Intake Interface"
                    />
                  )}
                </div>

                {/* Right Case Study Details Column */}
                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="font-[family-name:var(--font-manrope)] text-2xl sm:text-[26px] font-semibold tracking-[-0.02em] leading-[1.24] text-[var(--ink-primary)]">
                      {featuredProject.title}
                    </h3>

                    <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                      {featuredProject.description}
                    </p>

                    {/* Recessed Implementation Specification Panel */}
                    {featuredProject.details && (
                      <div className="mt-6 border border-[var(--border-hairline)] bg-[var(--surface-recessed)] p-5">
                        <span className="block font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)] mb-3.5">
                          Architecture &amp; Implementation
                        </span>
                        <ul className="space-y-2.5">
                          {featuredProject.details.map((detail, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                            >
                              <span className="font-mono text-[11px] text-[var(--accent-terracotta-ink)] shrink-0 mt-0.5">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="mt-7 pt-5 border-t border-[var(--border-hairline)] flex flex-col gap-5">
                    {featuredProject.technologies && (
                      <div>
                        <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)] mb-2.5">
                          Technology Stack
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {featuredProject.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="border border-[var(--border-hairline)] bg-[var(--surface-page)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)] transition-colors duration-200 hover:border-[var(--accent-sage)]/70"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {featuredProject.githubUrl && (
                      <div>
                        <a
                          href={featuredProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${featuredProject.title} repository on GitHub (opens in a new tab)`}
                          className="group/link inline-flex items-center gap-2.5 border border-[var(--border-strong)] bg-[var(--ink-primary)] px-4 py-2.5 text-xs font-medium tracking-[0.04em] uppercase text-[var(--surface-page)] transition-all duration-200 hover:bg-[var(--accent-olive)] hover:border-[var(--accent-olive)] hover:text-[#FBFAF6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-sage)]"
                        >
                          <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                          <span>View Repository on GitHub</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>
            </TiltCard3D>
          </Reveal>
        )}

        {/* Projects 02 & 03 — Asymmetrical 3D Case-Study Presentations */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {secondaryProjects.map((project, idx) => (
            <Reveal
              key={project.id}
              delay={0.12 + idx * 0.06}
              className={idx === 0 ? "lg:col-span-7" : "lg:col-span-5"}
            >
              <TiltCard3D maxTilt={3.2} className="h-full">
                <article
                  className={`group flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-5 sm:p-7 shadow-[0_14px_34px_-22px_rgba(23,26,24,0.18)] dark:shadow-[0_18px_38px_-20px_rgba(0,0,0,0.55)] transition-all duration-300 hover:border-[var(--accent-sage)]/75 hover:shadow-[0_22px_44px_-18px_rgba(23,26,24,0.22)] dark:hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.68)] ${
                    secondaryTopAccents[idx % secondaryTopAccents.length]
                  }`}
                >
                <div>
                  {project.previewImage && (
                    <ProjectBrowserFrame
                      src={project.previewImage}
                      alt={
                        project.previewAlt ??
                        `${project.title} application preview`
                      }
                      sizes={
                        idx === 0
                          ? "(max-width: 1024px) 100vw, 58vw"
                          : "(max-width: 1024px) 100vw, 42vw"
                      }
                      routeLabel={secondaryRoutes[idx] ?? `project /${project.id}`}
                    />
                  )}

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs tracking-[0.14em] uppercase text-[var(--accent-terracotta-ink)]">
                      {project.number} / {project.category}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                      Case Study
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
                          className="border border-[var(--border-hairline)] bg-[var(--surface-page)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)] transition-colors duration-200 hover:border-[var(--accent-sage)]/70"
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
                        className="group/link inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--surface-page)] px-3.5 py-2 text-xs font-medium tracking-[0.04em] uppercase text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--accent-terracotta)] hover:text-[var(--accent-terracotta-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-sage)]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Repository on GitHub</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  )}
                </div>
              </article>
              </TiltCard3D>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
