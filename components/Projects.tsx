"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Eye, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1.5 top-1.5 bottom-0 translate-y-1.5 rounded-lg border border-[var(--border-strong)]/60 bg-[var(--surface-recessed)]/80 transition-transform duration-300 group-hover/shot:translate-x-1 group-hover/shot:translate-y-2.5"
      />
      <div className="relative z-10 overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-paper)] shadow-[0_12px_26px_-18px_rgba(24,59,58,0.28)] dark:shadow-[0_14px_30px_-16px_rgba(0,0,0,0.6)] transition-all duration-300 ease-out group-hover/shot:-translate-y-1.5 group-hover/shot:[transform:rotateX(1.8deg)_rotateY(-1.2deg)] group-hover/shot:border-[var(--accent-coral)]">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--surface-recessed)] px-3 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-coral)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--accent-marigold)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--accent-sage)]" />
          </div>
          <span className="font-mono text-[10px] tracking-[0.06em] text-[var(--ink-muted)] truncate">
            {routeLabel}
          </span>
        </div>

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
  const prefersReducedMotion = useReducedMotion();
  const [featuredProject, ...secondaryProjects]: ProjectItem[] =
    projects.items;
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const secondaryRoutes = [
    "/smart_canteen/index.php",
    "/FOOD-DONATION/index.php",
  ];

  const secondaryTopAccents = [
    "border-t-2 border-t-[var(--accent-marigold)]",
    "border-t-2 border-t-[var(--accent-sage)]",
  ];

  return (
    <section
      id="projects"
      className="relative bg-[var(--surface-page)] py-20 sm:py-28 transition-colors duration-300"
    >
      <AmbientBackground variant="projects" />
      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number={projects.sectionNumber}
            label={projects.sectionLabel}
            title={projects.heading}
            subtitle={projects.subtitle}
          />
        </Reveal>

        {/* Project 01 — Featured 3D Case Study */}
        {featuredProject && (
          <Reveal delay={0.08} className="mt-14">
            <TiltCard3D maxTilt={2}>
              <article className="group relative overflow-hidden rounded-2xl border border-[var(--border-hairline)] border-t-4 border-t-[var(--accent-coral)] bg-[var(--surface-paper)] shadow-[0_20px_46px_-24px_rgba(24,59,58,0.22)] transition-all duration-300 hover:border-[var(--accent-coral)]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--surface-recessed)] px-5 sm:px-7 py-3">
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--accent-coral-ink)]">
                    CASE STUDY {featuredProject.number} ·{" "}
                    {featuredProject.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveProject(featuredProject)}
                    data-testid={`open-project-${featuredProject.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-paper)] px-3 py-1 font-mono text-[10px] tracking-[0.1em] uppercase text-[var(--ink-primary)] hover:border-[var(--accent-coral)] transition-colors cursor-pointer"
                  >
                    <Eye className="h-3 w-3" aria-hidden="true" />
                    <span>Inspect Project</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div
                    onClick={() => setActiveProject(featuredProject)}
                    className="lg:col-span-6 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] flex flex-col justify-center gap-6 bg-[var(--surface-muted)]/45 cursor-pointer"
                  >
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

                  <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <h3 className="font-[family-name:var(--font-manrope)] text-2xl sm:text-[26px] font-bold tracking-[-0.02em] leading-[1.24] text-[var(--ink-primary)]">
                        {featuredProject.title}
                      </h3>

                      <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                        {featuredProject.description}
                      </p>

                      {featuredProject.details && (
                        <div className="mt-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-recessed)] p-5">
                          <span className="block font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)] mb-3.5">
                            Architecture &amp; Implementation
                          </span>
                          <ul className="space-y-2.5">
                            {featuredProject.details.map((detail, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                              >
                                <span className="font-mono text-[11px] font-semibold text-[var(--accent-coral-ink)] shrink-0 mt-0.5">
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
                                className="rounded-md border border-[var(--border-hairline)] bg-[var(--surface-page)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveProject(featuredProject)}
                          className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-4 py-2.5 text-xs font-semibold tracking-[0.04em] uppercase text-[var(--surface-page)] hover:bg-[var(--accent-coral)] hover:text-[#FAF4EA] transition-colors cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open Details</span>
                        </button>

                        {featuredProject.githubUrl && (
                          <a
                            href={featuredProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${featuredProject.title} repository on GitHub (opens in a new tab)`}
                            className="group/link inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-page)] px-4 py-2.5 text-xs font-semibold tracking-[0.04em] uppercase text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-coral)] hover:text-[var(--accent-coral-ink)]"
                          >
                            <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </TiltCard3D>
          </Reveal>
        )}

        {/* Projects 02 & 03 */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {secondaryProjects.map((project, idx) => (
            <Reveal
              key={project.id}
              delay={0.12 + idx * 0.06}
              className={idx === 0 ? "lg:col-span-7" : "lg:col-span-5"}
            >
              <TiltCard3D maxTilt={2.8} className="h-full">
                <article
                  className={`group flex h-full flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-5 sm:p-7 shadow-[0_14px_34px_-22px_rgba(24,59,58,0.2)] transition-all duration-300 hover:border-[var(--accent-coral)] ${
                    secondaryTopAccents[idx % secondaryTopAccents.length]
                  }`}
                >
                  <div>
                    <div
                      onClick={() => setActiveProject(project)}
                      className="cursor-pointer"
                    >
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
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3">
                      <span className="font-mono text-xs tracking-[0.14em] uppercase text-[var(--accent-coral-ink)]">
                        {project.number} / {project.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        data-testid={`open-project-${project.id}`}
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-page)] px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] uppercase text-[var(--ink-primary)] hover:border-[var(--accent-coral)] transition-colors cursor-pointer"
                      >
                        <Eye className="h-3 w-3" aria-hidden="true" />
                        <span>Inspect</span>
                      </button>
                    </div>

                    <h3 className="mt-3 font-[family-name:var(--font-manrope)] text-xl sm:text-2xl font-bold tracking-[-0.015em] leading-[1.3] text-[var(--ink-primary)]">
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
                            className="rounded-md border border-[var(--border-hairline)] bg-[var(--surface-page)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink-primary)] px-4 py-2 text-xs font-semibold tracking-[0.04em] uppercase text-[var(--surface-page)] hover:bg-[var(--accent-coral)] hover:text-[#FAF4EA] transition-colors cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Details</span>
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} repository on GitHub (opens in a new tab)`}
                          className="group/link inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-page)] px-3.5 py-2 text-xs font-semibold tracking-[0.04em] uppercase text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-coral)] hover:text-[var(--accent-coral-ink)]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </TiltCard3D>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            key="project-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.title} details`}
            data-testid="project-detail-modal"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 p-4 sm:p-6 backdrop-blur-xs"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 18, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.98 }
              }
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border-2 border-[var(--accent-coral)] bg-[var(--surface-paper)] p-5 sm:p-8 text-[var(--ink-primary)] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
                <div>
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--accent-coral-ink)]">
                    PROJECT {activeProject.number} · {activeProject.category}
                  </span>
                  <h3 className="mt-1.5 font-[family-name:var(--font-manrope)] text-xl sm:text-2xl font-bold text-[var(--ink-primary)]">
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  data-testid="close-project-modal"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-page)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                <div
                  className={`grid gap-5 ${
                    activeProject.secondaryPreviewImage
                      ? "grid-cols-1 md:grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  {activeProject.previewImage && (
                    <ProjectBrowserFrame
                      src={activeProject.previewImage}
                      alt={
                        activeProject.previewAlt ??
                        `${activeProject.title} preview`
                      }
                      sizes="(max-width: 768px) 100vw, 800px"
                      routeLabel={`${activeProject.id} / primary`}
                    />
                  )}
                  {activeProject.secondaryPreviewImage && (
                    <ProjectBrowserFrame
                      src={activeProject.secondaryPreviewImage}
                      alt={
                        activeProject.secondaryPreviewAlt ??
                        `${activeProject.title} secondary view`
                      }
                      sizes="(max-width: 768px) 100vw, 800px"
                      routeLabel={`${activeProject.id} / intake`}
                    />
                  )}
                </div>

                <div>
                  <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                    {activeProject.description}
                  </p>

                  {activeProject.details && (
                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-page)] p-4">
                      {activeProject.details.map((detail, idx) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 text-sm text-[var(--ink-secondary)]"
                        >
                          <span className="font-mono text-xs font-semibold text-[var(--accent-coral-ink)] mt-0.5">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5">
                  {activeProject.technologies && (
                    <div className="flex flex-wrap gap-2">
                      {activeProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-hairline)] bg-[var(--surface-page)] px-2.5 py-1 font-mono text-xs text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-5 py-2.5 text-xs font-semibold tracking-[0.04em] uppercase text-[var(--surface-page)] hover:bg-[var(--accent-coral)] hover:text-[#FAF4EA] transition-colors"
                    >
                      <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                      <span>Open GitHub Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
