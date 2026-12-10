"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Camera,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  PenTool,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  DOMAIN_DOORS,
  type DomainDoorData,
  type DomainDoorId,
} from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { PortfolioCanvas } from "./three/PortfolioCanvas";

function DoorVisualBlueprint({ door }: { door: DomainDoorData }) {
  if (door.id === "build-lab") {
    return (
      <div className="relative overflow-hidden rounded-xl border border-[#2C5553] bg-[#183B3A] p-5 text-[#F1E7D8]">
        <div className="flex items-center justify-between border-b border-[#2C5553] pb-3 mb-4">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#CC735B]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#D5A64D]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#9AA985]" />
          </div>
          <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#9AA985]">
            build-lab / workspace
          </span>
        </div>
        <div className="space-y-2.5 font-mono text-xs">
          <div className="rounded-md border border-[#2C5553] bg-[#112A29] px-3 py-2 text-[#D5A64D]">
            &lt;FrontendStack architecture=&quot;responsive&quot; /&gt;
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-md border border-[#2C5553] bg-[#1D4745] p-3">
              <span className="block text-[10px] uppercase text-[#9AA985]">
                Core Web
              </span>
              <span className="mt-1 block text-xs font-semibold">
                HTML · CSS · JS
              </span>
            </div>
            <div className="rounded-md border border-[#2C5553] bg-[#1D4745] p-3">
              <span className="block text-[10px] uppercase text-[#D9A59B]">
                Frameworks
              </span>
              <span className="mt-1 block text-xs font-semibold">
                React · Next.js · PHP
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (door.id === "ai-lab") {
    return (
      <div className="relative overflow-hidden rounded-xl border border-[#B88C3B]/45 bg-[#2A2315] p-5 text-[#FAF4EA]">
        <div className="flex items-center justify-between border-b border-[#D5A64D]/25 pb-3 mb-4">
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#D5A64D]">
            LangGraph · Groq Pipeline
          </span>
          <Cpu className="h-4 w-4 text-[#D5A64D]" aria-hidden="true" />
        </div>
        <div className="flex items-center justify-between gap-2">
          {[
            { step: "PDF / Input", sub: "PyMuPDF" },
            { step: "LLM Router", sub: "Groq API" },
            { step: "Classify", sub: "Summary" },
          ].map((node, i) => (
            <div key={node.step} className="flex flex-1 items-center gap-2">
              <div className="flex-1 rounded-lg border border-[#D5A64D]/40 bg-[#3B301B] px-2.5 py-2.5 text-center">
                <span className="block font-mono text-[10px] font-semibold text-[#F1E7D8]">
                  {node.step}
                </span>
                <span className="block font-mono text-[9px] text-[#D5A64D]">
                  {node.sub}
                </span>
              </div>
              {i < 2 && (
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-[#D5A64D]"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (door.id === "experience-lab") {
    return (
      <div className="relative overflow-hidden rounded-xl border border-[#CC735B]/45 bg-[#331E18] p-5 text-[#FAF4EA]">
        <div className="flex items-center justify-between border-b border-[#CC735B]/30 pb-3 mb-4">
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#D9A59B]">
            Figma Design Boards
          </span>
          <PenTool className="h-4 w-4 text-[#CC735B]" aria-hidden="true" />
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          <div className="col-span-2 rounded-lg border border-[#CC735B]/35 bg-[#462921] p-3">
            <div className="h-2 w-14 rounded-full bg-[#D9A59B] mb-2" />
            <div className="h-10 rounded border border-dashed border-[#CC735B]/60 flex items-center justify-center font-mono text-[9px] text-[#F1E7D8]">
              Wireframe Canvas
            </div>
          </div>
          <div className="rounded-lg border border-[#D5A64D]/35 bg-[#2A1914] p-2.5 flex flex-col justify-between">
            <span className="h-3 w-3 rounded-full bg-[#CC735B]" />
            <span className="font-mono text-[9px] text-[#D9A59B]">
              Design Tokens
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#9AA985]/45 bg-[#232B1D] p-5 text-[#FAF4EA]">
      <div className="flex items-center justify-between border-b border-[#9AA985]/30 pb-3 mb-4">
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#C7D4B6]">
          Visual Storyboard
        </span>
        <Camera className="h-4 w-4 text-[#9AA985]" aria-hidden="true" />
      </div>
      <div className="grid grid-cols-12 gap-2.5">
        <div className="col-span-7 rounded-lg border border-[#9AA985]/40 bg-[#2F3928] p-3">
          <span className="block font-[family-name:var(--font-dm-serif)] italic text-base text-[#F1E7D8]">
            Aa · Editorial Poster
          </span>
          <span className="mt-1 block font-mono text-[9px] text-[#9AA985]">
            Canva · Social Layouts
          </span>
        </div>
        <div className="col-span-5 rounded-lg border border-[#D5A64D]/35 bg-[#1B2217] p-3 flex flex-col justify-between font-mono text-[9px]">
          <span className="text-[#D5A64D]">TIMELINE</span>
          <div className="flex gap-1">
            <span className="h-2 flex-1 rounded-xs bg-[#9AA985]" />
            <span className="h-2 flex-1 rounded-xs bg-[#CC735B]" />
            <span className="h-2 flex-1 rounded-xs bg-[#D5A64D]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive architectural four-door section bridging the 3D gallery wall with accessible navigation and detailed chamber overlays.
 */
export function DomainExplorer() {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredDoor, setHoveredDoor] = useState<DomainDoorId | null>(null);
  const [selectedDoor, setSelectedDoor] = useState<DomainDoorId | null>(null);
  const [roomVisible, setRoomVisible] = useState<DomainDoorId | null>(null);

  const openDoor = (id: DomainDoorId) => {
    setSelectedDoor(id);
    if (prefersReducedMotion) {
      setRoomVisible(id);
      return;
    }
    window.setTimeout(() => {
      setRoomVisible(id);
    }, 240);
  };

  const closeDoor = () => {
    setRoomVisible(null);
    setSelectedDoor(null);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && roomVisible) {
        closeDoor();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [roomVisible]);

  const activeDoor = DOMAIN_DOORS.find((d) => d.id === roomVisible) ?? null;

  const domainIcons: Record<DomainDoorId, typeof Code2> = {
    "build-lab": Code2,
    "ai-lab": Cpu,
    "experience-lab": PenTool,
    "creative-corner": Camera,
  };

  return (
    <section
      id="worlds"
      className="relative bg-[var(--surface-page)] py-20 sm:py-28 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <Reveal>
            <SectionHeader
              number="01"
              label="INTERACTIVE ARCHITECTURAL GALLERY"
              title="Open a Door to Explore My Work"
              subtitle="Each architectural doorway leads into one dimension of my digital studio—spanning frontend systems, applied AI workflows, UI/UX interface craft, and visual storytelling."
            />
          </Reveal>

          {/* Normal Accessible Door Navigation Controls */}
          <Reveal delay={0.06}>
            <nav
              aria-label="Quick domain doors navigation"
              className="flex flex-wrap gap-2"
            >
              {DOMAIN_DOORS.map((door) => {
                const Icon = domainIcons[door.id];
                const isActive = selectedDoor === door.id;
                return (
                  <button
                    key={door.id}
                    type="button"
                    onClick={() => openDoor(door.id)}
                    onMouseEnter={() => setHoveredDoor(door.id)}
                    onMouseLeave={() => setHoveredDoor(null)}
                    aria-expanded={roomVisible === door.id}
                    data-testid={`nav-door-${door.id}`}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "border-[var(--accent-coral)] bg-[var(--ink-primary)] text-[var(--surface-page)] shadow-sm"
                        : "border-[var(--border-strong)] bg-[var(--surface-paper)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)] hover:bg-[var(--surface-muted)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{door.title}</span>
                  </button>
                );
              })}
            </nav>
          </Reveal>
        </div>

        {/* Interactive 3D Architectural Wall Stage */}
        <div className="relative mt-10">
          <PortfolioCanvas
            hoveredDoor={hoveredDoor}
            selectedDoor={selectedDoor}
            onHoverDoor={setHoveredDoor}
            onSelectDoor={openDoor}
          />

          {/* Interactive Opened Chamber Overlay Inside Stage */}
          <AnimatePresence>
            {activeDoor && (
              <motion.div
                key={activeDoor.id}
                role="dialog"
                aria-modal="false"
                aria-label={`${activeDoor.title} chamber details`}
                data-testid="opened-door-chamber"
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 18, scale: 0.985 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 12, scale: 0.985 }
                }
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 overflow-hidden rounded-2xl border-2 bg-[var(--surface-paper)] shadow-[0_32px_68px_-28px_rgba(24,59,58,0.34)]"
                style={{ borderColor: activeDoor.accentHex }}
              >
                {/* Chamber Top Navigation Bar */}
                <div
                  className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-3.5 border-b border-[var(--border-hairline)]"
                  style={{
                    backgroundColor: `${activeDoor.accentHex}18`,
                  }}
                >
                  <button
                    type="button"
                    onClick={closeDoor}
                    data-testid="back-to-doors-button"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-page)] px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ink-primary)] hover:border-[var(--accent-coral)] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Back to the doors</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: activeDoor.accentHex }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--ink-primary)]">
                      Chamber {activeDoor.number} · {activeDoor.accentLabel}
                    </span>
                  </div>
                </div>

                {/* Chamber Content Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 lg:p-10 items-start">
                  <div className="lg:col-span-6 space-y-5">
                    <div>
                      <span className="font-mono text-xs tracking-[0.14em] uppercase text-[var(--accent-coral-ink)]">
                        {activeDoor.tagline}
                      </span>
                      <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                        {activeDoor.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                        {activeDoor.summary}
                      </p>
                    </div>

                    <DoorVisualBlueprint door={activeDoor} />

                    {activeDoor.note && (
                      <p className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-recessed)]/75 px-4 py-3 font-mono text-xs leading-relaxed text-[var(--ink-secondary)]">
                        Note: {activeDoor.note}
                      </p>
                    )}
                  </div>

                  <div className="lg:col-span-6 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center gap-2 pb-3 mb-4 border-b border-[var(--border-hairline)]">
                        <Layers
                          className="h-4 w-4 text-[var(--accent-coral-ink)]"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                          Inside This Domain
                        </span>
                      </div>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeDoor.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-page)] px-4 py-3 text-sm font-medium text-[var(--ink-primary)]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{ color: activeDoor.accentHex }}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Door Switching & Project Action Footer */}
                    <div className="mt-8 pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-4">
                      {activeDoor.featuredProjectLabel ? (
                        <a
                          href="#projects"
                          onClick={closeDoor}
                          className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-5 py-2.5 text-xs font-semibold tracking-[0.04em] uppercase text-[var(--surface-page)] hover:bg-[var(--accent-coral)] hover:text-[#FAF4EA] transition-colors"
                        >
                          <span>See {activeDoor.featuredProjectLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <a
                          href="#contact"
                          onClick={closeDoor}
                          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-page)] px-5 py-2.5 text-xs font-semibold tracking-[0.04em] uppercase text-[var(--ink-primary)] hover:border-[var(--accent-coral)] transition-colors"
                        >
                          <span>Discuss Collaboration</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}

                      <div className="flex items-center gap-2">
                        {DOMAIN_DOORS.map((door) => (
                          <button
                            key={door.id}
                            type="button"
                            onClick={() => openDoor(door.id)}
                            aria-label={`Switch to ${door.title}`}
                            className={`h-7 rounded-full border px-2.5 font-mono text-[10px] transition-colors cursor-pointer ${
                              door.id === activeDoor.id
                                ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--surface-page)]"
                                : "border-[var(--border-hairline)] bg-[var(--surface-page)] text-[var(--ink-muted)] hover:border-[var(--accent-coral)] hover:text-[var(--ink-primary)]"
                            }`}
                          >
                            {door.number}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
