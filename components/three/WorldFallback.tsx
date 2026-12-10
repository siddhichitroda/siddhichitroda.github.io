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
 * Architectural CSS-3D hallway matching the reference arched reeded doors & brass hardware.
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
          ? "border-[#C4B0B0]/16 bg-[#221F1F]"
          : "border-[#D5CDCA] bg-[#E4DFDB]"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage: isDark
            ? "radial-gradient(circle at 50% 0%, rgba(196, 176, 176, 0.14), transparent 60%)"
            : "radial-gradient(circle at 50% 0%, rgba(255, 250, 242, 0.7), transparent 62%)",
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
                {/* Arched Plaster Archway Casing + Lit Interior Room Depth */}
                <div
                  className={`relative w-full aspect-[4/7] rounded-t-full border-[6px] p-1 shadow-md transition-colors overflow-hidden ${
                    isDark
                      ? "border-[#3A3434] bg-[#050505]"
                      : "border-[#F2EFEC] bg-[#FBFAF8]"
                  }`}
                >
                  {/* Warm Lit Interior Studio Miniature behind Swinging Door */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1.5 rounded-t-full flex flex-col items-center justify-center gap-2 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at 60% 42%, ${door.accentHex}38, ${
                        isDark ? "#050505" : "#FBFAF8"
                      } 86%)`,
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

                  {/* Hinged Reeded Wood Door Leaf */}
                  <div
                    className="relative z-10 flex h-full w-full flex-col items-center justify-between rounded-t-full px-3 pt-7 pb-5 text-[#F0ECE9] shadow-lg transition-transform duration-500 ease-out origin-left"
                    style={{
                      backgroundColor: door.accentHex,
                      backgroundImage:
                        "repeating-linear-gradient(90deg, rgba(0,0,0,0.16) 0px, rgba(0,0,0,0.16) 2px, transparent 2px, transparent 8px)",
                      transform: isEntering
                        ? "rotateY(-68deg)"
                        : isAjar
                        ? "rotateY(-22deg)"
                        : "rotateY(0deg)",
                    }}
                  >
                    {/* Brass Riveted Nameplate */}
                    <div
                      className="w-[88%] rounded-[3px] border border-[#DFC79A]/60 px-2 py-1.5 text-center shadow-sm"
                      style={{
                        background:
                          "linear-gradient(135deg, #E2CA96 0%, #BD9B5C 55%, #8E6E37 100%)",
                      }}
                    >
                      <span className="block font-mono text-[8px] font-bold tracking-[0.14em] uppercase text-[#1A1818]/75">
                        DOOR {door.number}
                      </span>
                      <p className="font-[family-name:var(--font-manrope)] text-[11px] sm:text-xs font-bold leading-tight text-[#1A1818]">
                        {door.title}
                      </p>
                    </div>

                    {/* Brass Rose + Lever + Keyhole */}
                    <div className="flex w-full items-center justify-end pr-1.5">
                      <div className="flex flex-col items-end gap-1.5">
                        <span className="inline-flex h-2 w-7 items-center rounded-full bg-gradient-to-r from-[#E4CC97] to-[#A68449] shadow-xs transition-transform duration-200 group-hover:-rotate-12" />
                        <span className="mr-1 h-2.5 w-1.5 rounded-full bg-[#C7A667] shadow-2xs" />
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 font-mono text-[9px] tracking-[0.1em] uppercase text-[#F0ECE9]/90">
                      <DoorOpen className="h-3 w-3" aria-hidden="true" />
                      <span>{isEntering ? "Opening" : "Enter"}</span>
                    </span>
                  </div>
                </div>

                <span className="mt-2.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]">
                  {door.tagline}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
