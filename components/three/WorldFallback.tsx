"use client";

import { Camera, Code2, Cpu, DoorOpen, Layers, Sparkles } from "lucide-react";
import { DOMAIN_DOORS, type DomainDoorId } from "@/data/portfolio";

interface WorldFallbackProps {
  isDark: boolean;
  reason?: "loading" | "fallback" | "mobile";
  hoveredDoor: DomainDoorId | null;
  enteringDoor: DomainDoorId | null;
  onHoverDoor: (id: DomainDoorId | null) => void;
  onSelectDoor: (id: DomainDoorId) => void;
}

const roomSilhouettes = {
  "build-lab": Code2,
  "ai-lab": Cpu,
  "experience-lab": Layers,
  "creative-corner": Camera,
} as const;

/**
 * Architectural CSS-3D hallway with four arched interactive domain doors.
 * Used cleanly on phones, during WebGL hydration, or when WebGL 2D/Lite mode is selected.
 */
export function WorldFallback({
  isDark,
  reason = "fallback",
  hoveredDoor,
  enteringDoor,
  onHoverDoor,
  onSelectDoor,
}: WorldFallbackProps) {
  return (
    <div
      data-testid="world-scene-fallback"
      className={`relative w-full overflow-hidden border-y transition-colors duration-300 px-4 py-7 sm:px-8 sm:py-10 ${
        isDark
          ? "border-[#284240] bg-[#132524]"
          : "border-[#D8C7B1] bg-[#E8DAC6]/80"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(213, 166, 77, 0.22), transparent 62%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1040px]">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
            {reason === "mobile"
              ? "Interactive Architectural Doorway Hallway"
              : reason === "loading"
              ? "Preparing 3D Architectural Gallery..."
              : "Architectural Gallery · Lite Mode"}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--accent-coral-ink)]">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>Tap a door to step inside</span>
          </span>
        </div>

        {/* Four Arched Architectural Doors (2x2 mobile, 4-across desktop) */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
          style={{ perspective: "1000px" }}
        >
          {DOMAIN_DOORS.map((door) => {
            const isEntering = enteringDoor === door.id;
            const isAjar = hoveredDoor === door.id && !enteringDoor;
            const Silhouette = roomSilhouettes[door.id];

            return (
              <button
                key={door.id}
                type="button"
                disabled={Boolean(enteringDoor)}
                onClick={() => onSelectDoor(door.id)}
                onMouseEnter={() => onHoverDoor(door.id)}
                onMouseLeave={() => onHoverDoor(null)}
                data-testid={`fallback-door-${door.id}`}
                className={`group relative flex flex-col items-center transition-transform duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-coral)] cursor-pointer disabled:cursor-wait ${
                  isEntering ? "scale-[1.06] z-20" : ""
                }`}
              >
                {/* Arched Stone Archway Frame + Lit Interior Room Depth */}
                <div
                  className={`relative w-full aspect-[4/7] rounded-t-full border-[6px] p-1.5 shadow-md transition-colors overflow-hidden ${
                    isDark
                      ? "border-[#2F4E4B] bg-[#0B1716]"
                      : "border-[#FAF4EA] bg-[#DFCBB0]"
                  }`}
                >
                  {/* Warm Lit Interior Studio Miniature behind Swinging Door */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1.5 rounded-t-full flex flex-col items-center justify-center gap-2 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at 60% 42%, ${door.accentHex}44, ${
                        isDark ? "#0D1A19" : "#FAF4EA"
                      } 85%)`,
                    }}
                  >
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-current/20 shadow-inner"
                      style={{ color: door.accentHex }}
                    >
                      <Silhouette className="h-5 w-5 opacity-85" />
                    </div>
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      Enter Space
                    </span>
                  </div>

                  {/* Hinged Door Leaf Swinging Open */}
                  <div
                    className="relative z-10 flex h-full w-full flex-col items-center justify-between rounded-t-full px-3 pt-6 pb-5 text-[#FAF4EA] shadow-lg transition-transform duration-500 ease-out origin-left"
                    style={{
                      backgroundColor: door.accentHex,
                      backgroundImage:
                        "repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 2px, transparent 2px, transparent 10px)",
                      transform: isEntering
                        ? "rotateY(-68deg)"
                        : isAjar
                        ? "rotateY(-24deg)"
                        : "rotateY(0deg)",
                    }}
                  >
                    <div className="w-full text-center">
                      <span className="inline-block rounded-xs border border-[#FAF4EA]/35 bg-black/20 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] uppercase">
                        DOOR {door.number}
                      </span>
                      <p className="mt-2 font-[family-name:var(--font-manrope)] text-xs sm:text-sm font-bold leading-tight text-[#FAF4EA]">
                        {door.title}
                      </p>
                    </div>

                    {/* Hinges + Handle */}
                    <div className="flex w-full items-center justify-end pr-1.5">
                      <div className="flex flex-col items-end gap-1 rounded-xs border border-[#D5A64D]/60 bg-[#D5A64D]/25 px-1.5 py-2">
                        <span className="h-1.5 w-6 rounded-full bg-[#E5BE6E] shadow-xs transition-transform duration-200 group-hover:-rotate-12" />
                        <span className="h-2 w-1 rounded-full bg-[#181F1D]" />
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 font-mono text-[9px] tracking-[0.1em] uppercase opacity-90">
                      <DoorOpen className="h-3 w-3" aria-hidden="true" />
                      <span>{isEntering ? "Opening" : "Enter"}</span>
                    </span>
                  </div>
                </div>

                <span className="mt-2.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]">
                  {door.accentLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
