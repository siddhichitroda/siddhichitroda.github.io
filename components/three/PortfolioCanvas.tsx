"use client";

import { Box, Eye, RotateCcw } from "lucide-react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import {
  Component,
  type ReactNode,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { StudioRenderTier } from "./PortfolioScene";
import { SceneFallback } from "./SceneFallback";
import {
  getHotspotMeta,
  STUDIO_HOTSPOTS,
  type StudioHotspotId,
} from "./studioHotspots";

const StudioCanvasInner = dynamic(() => import("./StudioCanvasInner"), {
  ssr: false,
});

interface CanvasErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
  onError: () => void;
}

interface CanvasErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  CanvasErrorBoundaryProps,
  CanvasErrorBoundaryState
> {
  state: CanvasErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CanvasErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

let cachedWebGLSupport: boolean | null = null;

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    if (!window.WebGLRenderingContext) {
      cachedWebGLSupport = false;
      return false;
    }
    const canvas = document.createElement("canvas");
    const gl2 = canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false });
    const gl =
      gl2 ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    cachedWebGLSupport = Boolean(gl);
    return cachedWebGLSupport;
  } catch {
    cachedWebGLSupport = false;
    return false;
  }
}

const emptySubscribe = () => () => {};

function subscribeResize(callback: () => void) {
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

function getTierSnapshot(): StudioRenderTier {
  const width = window.innerWidth;
  return width < 640 ? "mobile" : width < 1024 ? "tablet" : "desktop";
}

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function getVisibilitySnapshot(): boolean {
  return document.visibilityState === "visible";
}

/**
 * Lazy-loaded, theme-reactive 3D Digital Studio container with WebGL fallback and viewport pause control.
 */
export function PortfolioCanvas() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const webglReady = useSyncExternalStore(
    emptySubscribe,
    () => detectWebGLSupport(),
    () => false
  );
  const tier = useSyncExternalStore<StudioRenderTier>(
    subscribeResize,
    getTierSnapshot,
    () => "desktop"
  );
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const isTabVisible = useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    () => true
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const [hasEnteredViewport, setHasEnteredViewport] = useState(true);
  const [isInViewport, setIsInViewport] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [manualFallback, setManualFallback] = useState(false);

  const [hoveredHotspot, setHoveredHotspot] = useState<StudioHotspotId | null>(
    null
  );
  const [selectedHotspot, setSelectedHotspot] =
    useState<StudioHotspotId>("workstation");

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsInViewport(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasEnteredViewport(true);
        }
      },
      { rootMargin: "140px 0px", threshold: 0.02 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : false;
  const activeId = hoveredHotspot ?? selectedHotspot;
  const activeMeta = getHotspotMeta(activeId);

  const webglAvailable = mounted && webglReady && !contextLost;
  const canRenderWebGL = webglAvailable && hasEnteredViewport && !manualFallback;

  const fallbackNode = (
    <SceneFallback
      isDark={isDark}
      reason={!mounted ? "loading" : "fallback"}
      activeHotspot={activeId}
      onSelectHotspot={(id) => setSelectedHotspot(id)}
    />
  );

  return (
    <div
      ref={containerRef}
      data-testid="digital-studio-stage"
      aria-label="Siddhi's Digital Studio interactive 3D workspace"
      className={`relative flex flex-col border transition-colors duration-300 shadow-[0_28px_64px_-28px_rgba(0,0,0,0.72)] ${
        isDark
          ? "border-[#303730] border-t-2 border-t-[#8A9682] bg-[#141714]"
          : "border-[#383F38] border-t-2 border-t-[#B77B61] bg-[#EAE6DC]"
      }`}
    >
      {/* Top Studio Viewport Chrome Bar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b transition-colors duration-300 ${
          isDark
            ? "border-[#2A302A] bg-[#1A1E1A] text-[#E6E3D8]"
            : "border-[#D4CFC0] bg-[#FAF8F2] text-[#171A18]"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#B77B61]"
          />
          <span className="font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.15em] uppercase">
            SIDDHI&apos;S DIGITAL STUDIO
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`hidden sm:inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase ${
              isDark
                ? "border-[#2F362F] bg-[#141714] text-[#9AA692]"
                : "border-[#D0CBB9] bg-[#F5F3EC] text-[#56634F]"
            }`}
          >
            <Box className="h-3 w-3" aria-hidden="true" />
            <span>{isDark ? "Charcoal 3D" : "Warm Ivory 3D"}</span>
          </span>

          {webglAvailable && (
            <button
              type="button"
              onClick={() => setManualFallback((prev) => !prev)}
              aria-label={
                manualFallback
                  ? "Enable interactive 3D canvas"
                  : "Switch to static studio fallback"
              }
              title={manualFallback ? "Show 3D view" : "Switch to static view"}
              className={`inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] uppercase cursor-pointer transition-colors ${
                isDark
                  ? "border-[#313831] bg-[#141714] text-[#C7CBC2] hover:border-[#8A9682]"
                  : "border-[#CCC6B4] bg-[#F5F3EC] text-[#292D29] hover:border-[#56634F]"
              }`}
            >
              {manualFallback ? (
                <>
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>3D View</span>
                </>
              ) : (
                <>
                  <Eye className="h-3 w-3" aria-hidden="true" />
                  <span>2D/Lite</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Main 3D WebGL Viewport or Fallback */}
      <div
        className={`relative w-full h-[330px] sm:h-[390px] lg:h-[420px] ${
          isDark ? "bg-[#141714]" : "bg-[#EDE9DE]"
        }`}
      >
        {canRenderWebGL ? (
          <CanvasErrorBoundary
            fallback={fallbackNode}
            onError={() => setContextLost(true)}
          >
            <StudioCanvasInner
              isDark={isDark}
              tier={tier}
              reducedMotion={reducedMotion}
              isInViewport={isInViewport && isTabVisible}
              activeHotspot={selectedHotspot}
              onHoverHotspot={setHoveredHotspot}
              onSelectHotspot={(id) => setSelectedHotspot(id)}
              onContextLost={() => setContextLost(true)}
            />
          </CanvasErrorBoundary>
        ) : (
          fallbackNode
        )}

        {/* Restrained Corner Interaction Hint (HTML Overlay, Non-Blocking, shown only in live 3D mode) */}
        {canRenderWebGL && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-3 left-3 border px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] uppercase backdrop-blur-xs ${
              isDark
                ? "border-[#313831]/85 bg-[#141714]/75 text-[#BFC4BB]"
                : "border-[#CFC9B7]/90 bg-[#FAF8F2]/85 text-[#545A52]"
            }`}
          >
            {tier === "mobile"
              ? "Drag gently · Tap chips below"
              : "Move cursor · Hover 3D modules"}
          </div>
        )}
      </div>

      {/* Interactive HTML Telemetry & Module Bar */}
      <div
        className={`border-t px-4 py-3 transition-colors duration-300 ${
          isDark
            ? "border-[#2A302A] bg-[#1A1E1A]"
            : "border-[#D4CFC0] bg-[#FAF8F2]"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-current/10">
          <div>
            <span
              className={`block font-mono text-[9px] tracking-[0.14em] uppercase ${
                isDark ? "text-[#9AA692]" : "text-[#56634F]"
              }`}
            >
              Active Studio Module
            </span>
            <p
              className={`font-[family-name:var(--font-manrope)] text-sm font-semibold ${
                isDark ? "text-[#F5F3EC]" : "text-[#171A18]"
              }`}
            >
              {activeMeta.title}
            </p>
          </div>
          <span
            className={`font-mono text-[11px] ${
              isDark ? "text-[#D49B82]" : "text-[#8A5038]"
            }`}
          >
            {activeMeta.stackSummary}
          </span>
        </div>

        {/* Interactive Hotspot Switcher Chips (Touch & Keyboard Friendly) */}
        <div
          role="group"
          aria-label="Inspect 3D studio objects"
          className="flex flex-wrap gap-1.5"
        >
          {STUDIO_HOTSPOTS.map((spot) => {
            const isSelected = activeId === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setSelectedHotspot(spot.id)}
                onMouseEnter={() => setHoveredHotspot(spot.id)}
                onMouseLeave={() => setHoveredHotspot(null)}
                aria-pressed={selectedHotspot === spot.id}
                className={`px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] border transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? isDark
                      ? "border-[#C78A70] bg-[#252B25] text-[#F5F3EC]"
                      : "border-[#B77B61] bg-[#F5F3EC] text-[#171A18] font-medium"
                    : isDark
                    ? "border-[#2D332D] bg-[#141714] text-[#9DA39A] hover:border-[#77836F] hover:text-[#DFDDD4]"
                    : "border-[#D8D3C4] bg-[#F2EFE6] text-[#545A52] hover:border-[#77836F] hover:text-[#171A18]"
                }`}
              >
                {spot.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
