"use client";

import { Cpu, Database, Globe, Layers, Monitor } from "lucide-react";
import { STUDIO_HOTSPOTS, type StudioHotspotId } from "./studioHotspots";

interface SceneFallbackProps {
  isDark: boolean;
  reason?: "loading" | "fallback";
  activeHotspot: StudioHotspotId | null;
  onSelectHotspot?: (id: StudioHotspotId) => void;
}

/**
 * Architectural CSS-3D studio fallback displayed while WebGL initializes or when WebGL is unavailable.
 */
export function SceneFallback({
  isDark,
  reason = "fallback",
  activeHotspot,
  onSelectHotspot,
}: SceneFallbackProps) {
  const palette = isDark
    ? {
        stage: "bg-[#151915] border-[#2C332C]",
        plinth: "bg-[#1E241E] border-[#343C34]",
        desk: "bg-[#242B24] border-[#3B443B]",
        screen: "bg-[#121612] border-[#77836F]/70",
        card: "bg-[#1B201B] border-[#313831] text-[#E6E3D8]",
        muted: "text-[#9DA39A]",
        sage: "bg-[#8A9682]",
        terracotta: "bg-[#C78A70]",
      }
    : {
        stage: "bg-[#EDE9DE] border-[#D7D2C3]",
        plinth: "bg-[#F7F4EC] border-[#CBC5B5]",
        desk: "bg-[#FAF8F2] border-[#C4BEA9]",
        screen: "bg-[#212521] border-[#56634F]",
        card: "bg-[#FBFAF6] border-[#D0CBB9] text-[#171A18]",
        muted: "text-[#545A52]",
        sage: "bg-[#56634F]",
        terracotta: "bg-[#B77B61]",
      };

  const icons: Record<StudioHotspotId, typeof Monitor> = {
    workstation: Monitor,
    "ai-neural": Cpu,
    "web-window": Globe,
    database: Database,
    "code-block": Layers,
  };

  return (
    <div
      data-testid="studio-scene-fallback"
      className={`relative flex h-full min-h-[340px] w-full flex-col justify-between overflow-hidden border p-5 sm:p-6 transition-colors duration-300 ${palette.stage}`}
    >
      {/* Subtle architectural perspective grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage: isDark
            ? "radial-gradient(circle, rgba(138,150,130,0.22) 1px, transparent 1px)"
            : "radial-gradient(circle, rgba(86,99,79,0.2) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className={`font-mono text-[10px] tracking-[0.14em] uppercase ${palette.muted}`}>
          {reason === "loading" ? "Initializing Studio Scene" : "Isometric Studio View"}
        </span>
        <span
          className={`font-mono text-[10px] tracking-[0.12em] uppercase px-2 py-0.5 border ${palette.card}`}
        >
          {isDark ? "Charcoal Mode" : "Warm Ivory"}
        </span>
      </div>

      {/* Tactile CSS-3D Architectural Workstation Diorama */}
      <div
        className="relative z-10 my-4 flex flex-1 items-center justify-center"
        style={{ perspective: "900px" }}
      >
        <div
          className={`relative w-full max-w-[320px] border p-5 shadow-xl transition-transform duration-500 ${palette.plinth}`}
          style={{ transform: "rotateX(16deg) rotateY(-12deg)" }}
        >
          {/* Elevated Monitor & Screen */}
          <div className={`mx-auto w-[86%] border p-3 shadow-md ${palette.screen}`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex gap-1">
                <span className={`h-1.5 w-1.5 rounded-full ${palette.terracotta}`} />
                <span className={`h-1.5 w-1.5 rounded-full ${palette.sage}`} />
              </div>
              <span className="h-1 w-10 bg-[#4A524A]" />
            </div>
            <div className="grid grid-cols-12 gap-1.5">
              <div className="col-span-4 space-y-1">
                <div className="h-2 w-full bg-[#2E362E]" />
                <div className="h-2 w-3/4 bg-[#2E362E]" />
                <div className={`h-4 w-full opacity-75 ${palette.sage}`} />
              </div>
              <div className="col-span-8 space-y-1.5">
                <div className="h-1.5 w-5/6 bg-[#E6E3D8]/75" />
                <div className={`h-1.5 w-2/3 opacity-85 ${palette.terracotta}`} />
                <div className="h-1.5 w-4/5 bg-[#8A9682]/70" />
                <div className="h-1.5 w-1/2 bg-[#E6E3D8]/50" />
              </div>
            </div>
          </div>

          {/* Desk Surface & Keyboard Slab */}
          <div className={`mt-3 border px-3 py-2.5 ${palette.desk}`}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex-1 space-y-1">
                <div className="h-1.5 w-full bg-current opacity-15" />
                <div className="h-1.5 w-4/5 bg-current opacity-15" />
              </div>
              <span className={`h-3 w-3 rounded-full ${palette.terracotta}`} />
            </div>
          </div>

          {/* Floating Database Cylinder & Node Accent */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            {STUDIO_HOTSPOTS.slice(1, 5).map((item) => {
              const Icon = icons[item.id];
              const isSelected = activeHotspot === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectHotspot?.(item.id)}
                  className={`flex items-center gap-2 border px-2.5 py-1.5 text-left transition-all cursor-pointer ${
                    palette.card
                  } ${
                    isSelected
                      ? "border-[var(--accent-terracotta)] -translate-y-0.5"
                      : "hover:-translate-y-0.5"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--accent-olive)]" />
                  <span className="font-mono text-[10px] truncate">{item.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className={`relative z-10 font-mono text-[10px] tracking-[0.08em] ${palette.muted}`}>
        Architectural fallback mode · All studio specs remain interactive
      </p>
    </div>
  );
}
