"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Camera,
  CheckCircle2,
  Code2,
  Cpu,
  Film,
  Home,
  LayoutGrid,
  Layers,
  Palette,
  PenTool,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  DOMAIN_DOORS,
  type DomainDoorId,
  portfolioData,
  type ProjectItem,
} from "@/data/portfolio";
import { AmbientBackground } from "@/components/AmbientBackground";
import { GitHubIcon } from "@/components/BrandIcons";
import { SkillIcon } from "@/components/SkillIcon";

interface DomainRoomPageProps {
  domainId: DomainDoorId;
}

const DOMAIN_ROUTES: Record<DomainDoorId, string> = {
  "build-lab": "/world/build-lab/",
  "ai-lab": "/world/ai-lab/",
  "experience-lab": "/world/experience-lab/",
  "creative-corner": "/world/creative-corner/",
};

function DomainProjectShowcaseCard({ project }: { project: ProjectItem }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-paper)] shadow-sm transition-colors duration-300">
      <div className="p-6 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--accent-coral-ink)]">
            {project.number} · {project.category}
          </span>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-page)] px-4 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-coral)] hover:bg-[var(--surface-muted)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <h3 className="mt-4 font-[family-name:var(--font-manrope)] text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[var(--ink-primary)]">
          {project.title}
        </h3>
        <p className="mt-3 max-w-3xl text-sm sm:text-[15.5px] leading-relaxed text-[var(--ink-secondary)]">
          {project.description}
        </p>

        {project.details && project.details.length > 0 && (
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 border-t border-[var(--border-hairline)] pt-6">
            {project.details.map((detail) => (
              <li
                key={detail}
                className="flex items-start gap-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[var(--ink-secondary)]"
              >
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-olive)]"
                  aria-hidden="true"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        )}

        {project.technologies && project.technologies.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border-hairline)] bg-[var(--surface-page)] px-3 py-1 font-mono text-[11px] text-[var(--ink-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Real Application Interface Previews */}
      {project.previewImage && (
        <div
          className={`border-t border-[var(--border-hairline)] bg-[var(--surface-muted)]/60 p-5 sm:p-7 ${
            project.secondaryPreviewImage ? "grid gap-5 lg:grid-cols-2" : ""
          }`}
        >
          <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] shadow-xs">
            <div className="flex items-center gap-1.5 border-b border-[var(--border-hairline)] bg-[var(--surface-recessed)]/80 px-3.5 py-2">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-terracotta)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--accent-marigold)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--accent-sage)]" />
              <span className="ml-2 font-mono text-[10px] text-[var(--ink-muted)] truncate">
                {project.title} — Primary View
              </span>
            </div>
            <div className="relative aspect-[16/10] w-full bg-[var(--surface-muted)]">
              <Image
                src={project.previewImage}
                alt={project.previewAlt ?? `${project.title} screenshot`}
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover object-top"
              />
            </div>
          </div>

          {project.secondaryPreviewImage && (
            <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] shadow-xs">
              <div className="flex items-center gap-1.5 border-b border-[var(--border-hairline)] bg-[var(--surface-recessed)]/80 px-3.5 py-2">
                <span className="h-2 w-2 rounded-full bg-[var(--accent-terracotta)]" />
                <span className="h-2 w-2 rounded-full bg-[var(--accent-marigold)]" />
                <span className="h-2 w-2 rounded-full bg-[var(--accent-sage)]" />
                <span className="ml-2 font-mono text-[10px] text-[var(--ink-muted)] truncate">
                  {project.title} — Structured Analysis
                </span>
              </div>
              <div className="relative aspect-[16/10] w-full bg-[var(--surface-muted)]">
                <Image
                  src={project.secondaryPreviewImage}
                  alt={
                    project.secondaryPreviewAlt ??
                    `${project.title} analysis interface`
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

/**
 * Shared architectural room showcase template backing all four static /world/* routes.
 */
export function DomainRoomPage({ domainId }: DomainRoomPageProps) {
  const doorIndex = DOMAIN_DOORS.findIndex((d) => d.id === domainId);
  const door = DOMAIN_DOORS[doorIndex] ?? DOMAIN_DOORS[0];
  const prevDoor =
    DOMAIN_DOORS[(doorIndex - 1 + DOMAIN_DOORS.length) % DOMAIN_DOORS.length];
  const nextDoor = DOMAIN_DOORS[(doorIndex + 1) % DOMAIN_DOORS.length];

  const { projects, experience, learningJourney } = portfolioData;
  const medintel = projects.items.find((p) => p.id === "medintel-ai");
  const smartCanteen = projects.items.find((p) => p.id === "smart-canteen");
  const foodDonation = projects.items.find((p) => p.id === "food-donation");

  const headerIconMap = {
    "build-lab": Code2,
    "ai-lab": Cpu,
    "experience-lab": PenTool,
    "creative-corner": Camera,
  } as const;
  const HeaderIcon = headerIconMap[domainId];

  const ambientVariant =
    domainId === "build-lab"
      ? "projects"
      : domainId === "ai-lab"
      ? "learning"
      : domainId === "experience-lab"
      ? "experience"
      : "about";

  return (
    <main
      id="main-content"
      className="relative flex-1 bg-[var(--surface-page)] pt-24 pb-20 sm:pt-28 sm:pb-24 transition-colors duration-300"
    >
      <AmbientBackground variant={ambientVariant} />

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-6 lg:px-8">
        {/* Top Back Navigation Row matching Reference Gallery Exit */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/#worlds"
              prefetch={false}
              data-testid="back-to-doors-link"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--btn-bg)] px-4 py-2 text-xs font-medium tracking-[0.04em] uppercase text-[var(--btn-fg)] shadow-xs transition-all hover:opacity-90"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to the doors</span>
            </Link>

            <Link
              href="/"
              prefetch={false}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-paper)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-coral)]"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
          </div>

          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
            DOOR {door.number} OF 04 · {door.accentLabel}
          </span>
        </div>

        {/* Unique Domain Hero Header */}
        <section className="mt-10 rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-paper)] p-7 sm:p-10 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#F0ECE9]"
                  style={{ backgroundColor: door.accentHex }}
                >
                  <HeaderIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--accent-coral-ink)]">
                  WORLD {door.number} — {door.tagline}
                </span>
              </div>

              <h1 className="mt-5 font-[family-name:var(--font-manrope)] text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[var(--ink-primary)]">
                {door.title}
              </h1>

              <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)]">
                {door.summary}
              </p>

              {door.note && (
                <p className="mt-4 inline-block rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-page)] px-4 py-2.5 font-mono text-[11.5px] leading-relaxed text-[var(--ink-muted)]">
                  {door.note}
                </p>
              )}
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-page)] p-5 sm:p-6">
              <span className="font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                Inside This Room
              </span>
              <ul className="mt-4 space-y-2.5">
                {door.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-[13px] font-medium text-[var(--ink-primary)]"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: door.accentHex }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* =======================================================
            01 · BUILD LAB WORKSPACE
           ======================================================= */}
        {domainId === "build-lab" && (
          <div className="mt-12 space-y-12">
            <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-coral-ink)]">
                    Web Stack &amp; Implementation
                  </span>
                  <h2 className="mt-1 font-[family-name:var(--font-manrope)] text-xl sm:text-2xl font-bold text-[var(--ink-primary)]">
                    Frontend, Backend &amp; Responsive Web Development
                  </h2>
                </div>
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                  {experience.items[0].company} · {experience.items[0].duration}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  "HTML5",
                  "CSS3",
                  "JavaScript",
                  "PHP",
                  "Bootstrap",
                  "MySQL",
                  "WordPress",
                  "WooCommerce",
                ].map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-page)] px-3.5 py-3"
                  >
                    <SkillIcon skill={skill} />
                    <span className="text-xs sm:text-sm font-medium text-[var(--ink-primary)]">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {["React", "Next.js", "TypeScript", "Tailwind CSS", "Responsive Web Design"].map(
                  (extra) => (
                    <span
                      key={extra}
                      className="rounded-full border border-[var(--border-strong)]/65 bg-[var(--surface-muted)] px-3 py-1 font-mono text-[11px] text-[var(--ink-primary)]"
                    >
                      {extra}
                    </span>
                  )
                )}
              </div>
            </section>

            <section className="space-y-6">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-coral-ink)]">
                  Built &amp; Tested Systems
                </span>
                <h2 className="mt-1 font-[family-name:var(--font-manrope)] text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
                  Web Applications
                </h2>
              </div>

              {smartCanteen && <DomainProjectShowcaseCard project={smartCanteen} />}
              {foodDonation && <DomainProjectShowcaseCard project={foodDonation} />}
            </section>
          </div>
        )}

        {/* =======================================================
            02 · AI LAB WORKSPACE
           ======================================================= */}
        {domainId === "ai-lab" && (
          <div className="mt-12 space-y-12">
            <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-6 sm:p-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-coral-ink)]">
                Applied Workflow Design
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-manrope)] text-xl sm:text-2xl font-bold text-[var(--ink-primary)]">
                Structured AI Pipelines &amp; Document Intelligence
              </h2>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {[
                  {
                    step: "01 · Input & Parsing",
                    title: "Complaint & PDF Ingestion",
                    text: "Extracting clean content from narrative reports and uploaded documents using PyMuPDF and FastAPI endpoints.",
                  },
                  {
                    step: "02 · Graph Routing",
                    title: "LangGraph State Flow",
                    text: "Coordinated workflow nodes that identify missing patient or batch attributes before complaint classification.",
                  },
                  {
                    step: "03 · Structured Review",
                    title: "Severity, Risk & Routing",
                    text: "Presenting extracted fields, risk level, assigned department, and next actions inside an accessible React UI.",
                  },
                ].map((stage) => (
                  <div
                    key={stage.step}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-page)] p-5"
                  >
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--accent-coral-ink)]">
                      {stage.step}
                    </span>
                    <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-base font-bold text-[var(--ink-primary)]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                      {stage.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {medintel && (
              <section className="space-y-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-coral-ink)]">
                  Featured AI Project
                </span>
                <DomainProjectShowcaseCard project={medintel} />
              </section>
            )}

            <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <SkillIcon skill="Python" />
                <h2 className="font-[family-name:var(--font-manrope)] text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                  Ongoing AI &amp; Technical Learning
                </h2>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {learningJourney.interests.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-page)] p-5"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-coral-ink)]">
                      Track {item.index}
                    </span>
                    <h3 className="mt-1.5 font-[family-name:var(--font-manrope)] text-base font-bold text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* =======================================================
            03 · EXPERIENCE LAB WORKSPACE
           ======================================================= */}
        {domainId === "experience-lab" && (
          <div className="mt-12 space-y-12">
            <section className="grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: LayoutGrid,
                  title: "Wireframes & Visual Structure",
                  description:
                    "Structuring Figma wireframes, spatial hierarchy, and clean modular layouts before implementation in CSS and React.",
                },
                {
                  icon: Layers,
                  title: "Responsive Grid & Contrast",
                  description:
                    "Ensuring typography, interactive states, and fluid grids hold cleanly across 360px phones and desktop monitors.",
                },
                {
                  icon: Sparkles,
                  title: "Design Thinking in Practice",
                  description:
                    "Connecting intuitive user journeys with clear micro-feedback, focus states, and restrained visual polish.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-6 shadow-xs"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface-page)] text-[var(--accent-coral-ink)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-lg font-bold text-[var(--ink-primary)]">
                      {card.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </section>

            <section className="rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-paper)] p-6 sm:p-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-coral-ink)]">
                Practical Internship Delivery
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-manrope)] text-2xl font-bold text-[var(--ink-primary)]">
                {experience.items[0].position} — {experience.items[0].company}
              </h2>
              <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                {experience.items[0].duration}
              </p>
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                {experience.items[0].description}
              </p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 border-t border-[var(--border-hairline)] pt-5">
                {experience.items[0].responsibilities.map((resp) => (
                  <li
                    key={resp}
                    className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed text-[var(--ink-secondary)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-olive)]"
                      aria-hidden="true"
                    />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-6 sm:p-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                Design System Palette
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ink-primary)]">
                Warm Stone &amp; Obsidian Studio Tokens
              </h2>
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-6 gap-3">
                {[
                  { name: "Gallery Stone", hex: "#E8E4E0" },
                  { name: "Obsidian Ink", hex: "#1A1818" },
                  { name: "Midnight Slate", hex: "#22304A" },
                  { name: "Deep Plum", hex: "#4A3540" },
                  { name: "Studio Sage", hex: "#7A8670" },
                  { name: "Burnished Clay", hex: "#A4552C" },
                ].map((swatch) => (
                  <div
                    key={swatch.name}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-page)] p-2.5"
                  >
                    <div
                      className="h-14 w-full rounded-lg border border-black/10"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <p className="mt-2 font-[family-name:var(--font-manrope)] text-xs font-bold text-[var(--ink-primary)]">
                      {swatch.name}
                    </p>
                    <p className="font-mono text-[10px] text-[var(--ink-muted)]">
                      {swatch.hex}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* =======================================================
            04 · CREATIVE CORNER WORKSPACE (COMPLEMENTARY INTEREST)
           ======================================================= */}
        {domainId === "creative-corner" && (
          <div className="mt-12 space-y-12">
            <section className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  icon: Palette,
                  title: "Canva & Social Media Creatives",
                  subtitle: "Layout & Visual Consistency",
                  description:
                    "Designing clean social announcements, visual carousels, and event collateral in Canva with readable spacing and balanced colour harmonies.",
                },
                {
                  icon: Layers,
                  title: "Poster & Editorial Layouts",
                  subtitle: "Visual Hierarchy",
                  description:
                    "Structuring clear focal headlines, clean typography framing, and generous whitespace across posters and creative briefs.",
                },
                {
                  icon: Camera,
                  title: "Photo Framing & Colour Editing",
                  subtitle: "Lighting & Composition",
                  description:
                    "Refining natural exposure, tone balance, and framing composition so photography feels warm and cohesive without over-processing.",
                },
                {
                  icon: Film,
                  title: "Video Editing & Pacing",
                  subtitle: "Visual Storytelling",
                  description:
                    "Assembling short clips, balanced transitions, and pacing rhythm for clean project walk-throughs and creative stories.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-6 sm:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-olive)]">
                        {item.subtitle}
                      </span>
                      <Icon
                        className="h-5 w-5 text-[var(--accent-coral-ink)]"
                        aria-hidden="true"
                      />
                    </div>
                    <h2 className="mt-3 font-[family-name:var(--font-manrope)] text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                      {item.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </section>

            <section className="rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-muted)]/60 p-6 sm:p-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                Creative Perspective Alongside Engineering
              </span>
              <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                My primary focus remains Information Technology, web development, and AI application building—while exploring Canva composition, visual storytelling, poster design, and photo/video editing helps strengthen how I shape thoughtful software interfaces.
              </p>
            </section>
          </div>
        )}

        {/* Bottom Prev / Back to Doors / Next Room Navigation */}
        <nav
          aria-label="Explore other domain spaces"
          className="mt-16 grid gap-4 border-t border-[var(--border-hairline)] pt-10 sm:grid-cols-3"
        >
          <Link
            href={DOMAIN_ROUTES[prevDoor.id]}
            prefetch={false}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-5 transition-colors hover:border-[var(--accent-coral)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              <span>Previous Space</span>
            </span>
            <span className="mt-2 font-[family-name:var(--font-manrope)] text-base font-bold text-[var(--ink-primary)]">
              {prevDoor.number} · {prevDoor.title}
            </span>
          </Link>

          <Link
            href="/#worlds"
            prefetch={false}
            className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--btn-bg)] p-5 text-center text-[var(--btn-fg)] transition-opacity hover:opacity-92"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-80">
              Architectural Hallway
            </span>
            <span className="mt-1.5 inline-flex items-center gap-2 font-[family-name:var(--font-manrope)] text-sm font-bold">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to the doors</span>
            </span>
          </Link>

          <Link
            href={DOMAIN_ROUTES[nextDoor.id]}
            prefetch={false}
            className="flex flex-col items-end justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-5 text-right transition-colors hover:border-[var(--accent-coral)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              <span>Next Space</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
            <span className="mt-2 font-[family-name:var(--font-manrope)] text-base font-bold text-[var(--ink-primary)]">
              {nextDoor.number} · {nextDoor.title}
            </span>
          </Link>
        </nav>
      </div>
    </main>
  );
}
