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
import { AmbientBackground } from "./AmbientBackground";
import { GitHubIcon } from "./BrandIcons";
import { SkillIcon } from "./SkillIcon";

interface DomainPageViewProps {
  domainId: DomainDoorId;
}

const DOMAIN_ROUTES: Record<DomainDoorId, string> = {
  "build-lab": "/world/build-lab/",
  "ai-lab": "/world/ai-lab/",
  "experience-lab": "/world/experience-lab/",
  "creative-corner": "/world/creative-corner/",
};

function DomainProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-paper)] shadow-sm transition-colors duration-300">
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--accent-coral-ink)]">
            {project.number} · {project.category}
          </span>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-page)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-coral)] hover:bg-[var(--surface-muted)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <h3 className="mt-4 font-[family-name:var(--font-manrope)] text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
          {project.title}
        </h3>
        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
          {project.description}
        </p>

        {project.details && project.details.length > 0 && (
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 border-t border-[var(--border-hairline)] pt-5">
            {project.details.map((detail) => (
              <li
                key={detail}
                className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed text-[var(--ink-secondary)]"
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
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--border-hairline)] bg-[var(--surface-page)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Real Application Screenshots */}
      {project.previewImage && (
        <div
          className={`border-t border-[var(--border-hairline)] bg-[var(--surface-recessed)]/55 p-4 sm:p-6 ${
            project.secondaryPreviewImage
              ? "grid gap-4 lg:grid-cols-2"
              : ""
          }`}
        >
          <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-paper)]">
            <div className="flex items-center gap-1.5 border-b border-[var(--border-hairline)] bg-[var(--surface-recessed)] px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-coral)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--accent-marigold)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--accent-sage)]" />
              <span className="ml-2 font-mono text-[10px] text-[var(--ink-muted)] truncate">
                {project.title} — Interface Preview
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
            <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-paper)]">
              <div className="flex items-center gap-1.5 border-b border-[var(--border-hairline)] bg-[var(--surface-recessed)] px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--accent-coral)]" />
                <span className="h-2 w-2 rounded-full bg-[var(--accent-marigold)]" />
                <span className="h-2 w-2 rounded-full bg-[var(--accent-sage)]" />
                <span className="ml-2 font-mono text-[10px] text-[var(--ink-muted)] truncate">
                  {project.title} — Analysis & Summary
                </span>
              </div>
              <div className="relative aspect-[16/10] w-full bg-[var(--surface-muted)]">
                <Image
                  src={project.secondaryPreviewImage}
                  alt={
                    project.secondaryPreviewAlt ??
                    `${project.title} secondary interface`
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

export function DomainPageView({ domainId }: DomainPageViewProps) {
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
        {/* Top Back Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/#worlds"
              prefetch={false}
              data-testid="back-to-doors-link"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--ink-primary)] px-4 py-2 text-xs font-medium tracking-[0.04em] uppercase text-[var(--surface-page)] transition-all hover:opacity-90"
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

          {/* Room Index Indicator */}
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
            DOOR {door.number} OF 04 · {door.accentLabel}
          </span>
        </div>

        {/* Domain Hero Banner */}
        <section className="mt-10 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-paper)] p-7 sm:p-10 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#FAF4EA]"
                  style={{ backgroundColor: door.accentHex }}
                >
                  <HeaderIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--accent-coral-ink)]">
                  WORLD {door.number} — {door.tagline}
                </span>
              </div>

              <h1 className="mt-5 font-[family-name:var(--font-manrope)] text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[var(--ink-primary)]">
                {door.title}
              </h1>

              <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)]">
                {door.summary}
              </p>

              {door.note && (
                <p className="mt-4 inline-block rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-page)] px-4 py-2.5 font-mono text-[11.5px] leading-relaxed text-[var(--ink-muted)]">
                  {door.note}
                </p>
              )}
            </div>

            <div className="lg:col-span-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-page)] p-5">
              <span className="font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                Inside This Space
              </span>
              <ul className="mt-3.5 space-y-2.5">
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
            DOMAIN 01: BUILD LAB CONTENT
           ======================================================= */}
        {domainId === "build-lab" && (
          <div className="mt-12 space-y-12">
            {/* Web Stack Strip */}
            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-coral-ink)]">
                    Development Stack
                  </span>
                  <h2 className="mt-1 font-[family-name:var(--font-manrope)] text-xl sm:text-2xl font-bold text-[var(--ink-primary)]">
                    Frontend, Backend &amp; Responsive Web Engineering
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

              <div className="mt-4 flex flex-wrap gap-2">
                {["React", "Next.js", "TypeScript", "Tailwind CSS", "Responsive Web Design"].map(
                  (extra) => (
                    <span
                      key={extra}
                      className="rounded-full border border-[var(--border-strong)]/65 bg-[var(--surface-recessed)]/65 px-3 py-1 font-mono text-[11px] text-[var(--ink-primary)]"
                    >
                      {extra}
                    </span>
                  )
                )}
              </div>
            </section>

            {/* Real Web Projects */}
            <section className="space-y-6">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-coral-ink)]">
                  Practical Builds
                </span>
                <h2 className="mt-1 font-[family-name:var(--font-manrope)] text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
                  Full-Stack Web Applications
                </h2>
              </div>

              {smartCanteen && <DomainProjectCard project={smartCanteen} />}
              {foodDonation && <DomainProjectCard project={foodDonation} />}
            </section>
          </div>
        )}

        {/* =======================================================
            DOMAIN 02: AI LAB CONTENT
           ======================================================= */}
        {domainId === "ai-lab" && (
          <div className="mt-12 space-y-12">
            {/* Pipeline Flow Breakdown */}
            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-6 sm:p-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-marigold-ink)]">
                Structured AI Architecture
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-manrope)] text-xl sm:text-2xl font-bold text-[var(--ink-primary)]">
                How I Approach AI Application Workflows
              </h2>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {[
                  {
                    step: "01 · Input & Parsing",
                    title: "Text & Document Extraction",
                    text: "Clean extraction from complaint descriptions and uploaded PDF reports via PyMuPDF and FastAPI routes.",
                  },
                  {
                    step: "02 · Orchestration",
                    title: "LangGraph State Routing",
                    text: "Deterministic workflow transitions prompting follow-ups when details like batch, medicine, or severity are incomplete.",
                  },
                  {
                    step: "03 · Structured Output",
                    title: "Classification & Action Plan",
                    text: "Organising extracted facts, risk tier, department routing, and recommended review steps inside a React dashboard.",
                  },
                ].map((stage) => (
                  <div
                    key={stage.step}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-page)] p-5"
                  >
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--accent-marigold-ink)]">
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

            {/* Featured MedIntel AI Project with both Real Screenshots */}
            {medintel && (
              <section className="space-y-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-coral-ink)]">
                  Flagship AI Build
                </span>
                <DomainProjectCard project={medintel} />
              </section>
            )}

            {/* Learning Focus */}
            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <SkillIcon skill="Python" />
                <h2 className="font-[family-name:var(--font-manrope)] text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                  Current AI &amp; Emerging Tech Learning
                </h2>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {learningJourney.interests.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-page)] p-5"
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
            DOMAIN 03: EXPERIENCE LAB CONTENT
           ======================================================= */}
        {domainId === "experience-lab" && (
          <div className="mt-12 space-y-12">
            {/* Design Thinking & Figma Pillars */}
            <section className="grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: LayoutGrid,
                  title: "Wireframing & Interface Layout",
                  description:
                    "Planning clear spacing systems, component hierarchy, and readable information flow before translating screens into HTML/CSS and React.",
                },
                {
                  icon: Layers,
                  title: "Responsive Grid & Typography",
                  description:
                    "Designing interfaces that scale cleanly between 360px mobile screens and wide desktop viewports without crowding or horizontal overflow.",
                },
                {
                  icon: Sparkles,
                  title: "Intentional Micro-Interactions",
                  description:
                    "Adding tactile hover cues, focus-accessible states, and subtle motion that clarify interface state rather than distracting visitors.",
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

            {/* Real Experience Connection */}
            <section className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-paper)] p-6 sm:p-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-coral-ink)]">
                Practical Internship Context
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
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-coral)]"
                      aria-hidden="true"
                    />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Portfolio Design Tokens Sample */}
            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-6 sm:p-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                Interface Study · Current Portfolio System
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ink-primary)]">
                Warm Oat &amp; Forest Editorial Palette
              </h2>
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-3">
                {[
                  { name: "Warm Oat", hex: "#F1E7D8", lightText: false },
                  { name: "Deep Forest", hex: "#183B3A", lightText: true },
                  { name: "Burnt Coral", hex: "#CC735B", lightText: true },
                  { name: "Warm Marigold", hex: "#D5A64D", lightText: false },
                  { name: "Muted Sage", hex: "#9AA985", lightText: false },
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
            DOMAIN 04: CREATIVE CORNER CONTENT
           ======================================================= */}
        {domainId === "creative-corner" && (
          <div className="mt-12 space-y-12">
            <section className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  icon: Palette,
                  title: "Canva & Social Media Creatives",
                  subtitle: "Layout & Brand Consistency",
                  description:
                    "Creating clean visual announcements, carousel slides, and event graphics in Canva with balanced margins, readable typography, and consistent visual palettes.",
                },
                {
                  icon: Layers,
                  title: "Poster & Editorial Layouts",
                  subtitle: "Visual Hierarchy",
                  description:
                    "Organising headline focal points, supporting information blocks, and negative space so posters communicate key details at a glance.",
                },
                {
                  icon: Camera,
                  title: "Photo Framing & Colour Editing",
                  subtitle: "Lighting & Composition",
                  description:
                    "Adjusting natural exposure, colour balance, and clean framing to make visual assets feel cohesive and warm without heavy artificial filters.",
                },
                {
                  icon: Film,
                  title: "Video Editing & Pacing",
                  subtitle: "Visual Storytelling",
                  description:
                    "Trimming clips, matching transitions to pacing, and pairing simple motion cuts to present project walk-throughs and short stories cleanly.",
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
                        className="h-5 w-5 text-[var(--accent-sage)]"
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

            {/* Note tying Creative Corner back to Engineering */}
            <section className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-recessed)]/55 p-6 sm:p-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                Why Visual Storytelling Matters in Software
              </span>
              <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                My core focus remains Information Technology, web development, and AI application building—while exploring visual composition, Canva layout work, photo framing, and video editing strengthens how I structure clear interfaces and present technical projects.
              </p>
            </section>
          </div>
        )}

        {/* Bottom Prev / Next Room & Back to Doors Controls */}
        <nav
          aria-label="Explore other domain spaces"
          className="mt-16 grid gap-4 border-t border-[var(--border-hairline)] pt-10 sm:grid-cols-3"
        >
          <Link
            href={DOMAIN_ROUTES[prevDoor.id]}
            prefetch={false}
            className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-5 transition-colors hover:border-[var(--accent-coral)]"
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
            className="flex flex-col items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--ink-primary)] p-5 text-center text-[var(--surface-page)] transition-opacity hover:opacity-92"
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
            className="flex flex-col items-end justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-paper)] p-5 text-right transition-colors hover:border-[var(--accent-coral)]"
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
