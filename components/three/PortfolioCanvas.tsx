"use client";

import { Eye, RotateCcw } from "lucide-react";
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
import { DOMAIN_DOORS, type DomainDoorId } from "@/data/portfolio";
import type { WorldRenderTier } from "./PortfolioWorld";
import { WorldFallback } from "./WorldFallback";

const WorldCanvasInner = dynamic(() => import("./WorldCanvasInner"), {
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

function getTierSnapshot(): WorldRenderTier {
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

interface PortfolioCanvasProps {
  hoveredDoor: DomainDoorId | null;
  selectedDoor: DomainDoorId | null;
  onHoverDoor: (id: DomainDoorId | null) => void;
  onSelectDoor: (id: DomainDoorId) => void;
}

/**
 * Single lazy-loaded WebGL container rendering Siddhi's architectural four-door gallery,
 * with automatic mobile simplification, off-screen frame pausing, and graceful CSS-3D fallback.
 */
export function PortfolioCanvas({
  hoveredDoor,
  selectedDoor,
  onHoverDoor,
  onSelectDoor,
}: PortfolioCanvasProps) {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const webglReady = useSyncExternalStore(
    emptySubscribe,
    () => detectWebGLSupport(),
    () => false
  );
  const tier = useSyncExternalStore<WorldRenderTier>(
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
  const [hasApproached, setHasApproached] = useState(false);
  const [isInViewport, setIsInViewport] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [manualModeOverride, setManualModeOverride] = useState<
    "auto" | "webgl" | "fallback"
  >("auto");

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasApproached(true);
        }
      },
      { rootMargin: "950px 0px", threshold: 0.01 }
    );

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        setIsInViewport(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: "80px 0px", threshold: 0.02 }
    );

    preloadObserver.observe(node);
    visibilityObserver.observe(node);
    return () => {
      preloadObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : false;
  const webglSupported = mounted && webglReady && !contextLost;

  // On phones (<640px), default to smooth touch-friendly CSS-3D hallway unless visitor explicitly opts in
  const preferWebGL =
    manualModeOverride === "webgl"
      ? true
      : manualModeOverride === "fallback"
      ? false
      : tier !== "mobile";

  const canRenderWebGL = webglSupported && preferWebGL && hasApproached;
  const activeHoverMeta = DOMAIN_DOORS.find(
    (d) => d.id === (hoveredDoor ?? selectedDoor)
  );

  const fallbackNode = (
    <WorldFallback
      isDark={isDark}
      reason={
        !mounted
          ? "loading"
          : tier === "mobile" && manualModeOverride === "auto"
          ? "mobile"
          : "fallback"
      }
      hoveredDoor={hoveredDoor}
      selectedDoor={selectedDoor}
      onHoverDoor={onHoverDoor}
      onSelectDoor={onSelectDoor}
    />
  );

  return (
    <div
      ref={containerRef}
      data-testid="architectural-world-stage"
      aria-label="Interactive 3D architectural hallway featuring four domain doors"
      className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-paper)] shadow-[0_28px_60px_-28px_rgba(24,59,58,0.28)] dark:shadow-[0_32px_68px_-24px_rgba(0,0,0,0.65)] transition-colors duration-300"
    >
      {/* Top Gallery Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--surface-paper)] px-4 sm:px-6 py-3">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-[var(--accent-marigold)]"
          />
          <span className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--ink-primary)]">
            SIDDHI&apos;S FOUR WORLDS · 3D GALLERY
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
            {canRenderWebGL
              ? "Hover or Click Any Arch"
              : "Tap Any Arch to Enter"}
          </span>

          {webglSupported && (
            <button
              type="button"
              data-testid="world-mode-toggle"
              onClick={() =>
                setManualModeOverride(canRenderWebGL ? "fallback" : "webgl")
              }
              aria-label={
                canRenderWebGL
                  ? "Switch to CSS 2D/Lite gallery view"
                  : "Enable interactive 3D WebGL view"
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-page)] px-3 py-1 font-mono text-[10px] tracking-[0.08em] uppercase text-[var(--ink-primary)] hover:border-[var(--accent-coral)] transition-colors cursor-pointer"
            >
              {canRenderWebGL ? (
                <>
                  <Eye className="h-3 w-3" aria-hidden="true" />
                  <span>2D/Lite</span>
                </>
              ) : (
                <>
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>3D View</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Main 3D Corridor Stage or Architectural Fallback */}
      {canRenderWebGL ? (
        <div className="relative h-[400px] sm:h-[460px] lg:h-[500px] w-full">
          <CanvasErrorBoundary
            fallback={fallbackNode}
            onError={() => setContextLost(true)}
          >
            <WorldCanvasInner
              isDark={isDark}
              tier={tier}
              reducedMotion={reducedMotion}
              isInViewport={isInViewport && isTabVisible}
              hoveredDoor={hoveredDoor}
              selectedDoor={selectedDoor}
              onHoverDoor={onHoverDoor}
              onSelectDoor={onSelectDoor}
              onContextLost={() => setContextLost(true)}
            />
          </CanvasErrorBoundary>

          {/* Architectural Floor Door Nameplate Overlay Strip (keeps canvas typography clean!) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 px-4 sm:px-6 flex justify-center">
            <div className="pointer-events-auto grid grid-cols-4 gap-2 sm:gap-3 w-full max-w-[920px]">
              {DOMAIN_DOORS.map((door) => {
                const isLit = hoveredDoor === door.id || selectedDoor === door.id;
                return (
                  <button
                    key={door.id}
                    type="button"
                    onMouseEnter={() => onHoverDoor(door.id)}
                    onMouseLeave={() => onHoverDoor(null)}
                    onClick={() => onSelectDoor(door.id)}
                    data-testid={`door-plaque-${door.id}`}
                    className={`group flex flex-col items-center rounded-lg border px-2 py-2 text-center backdrop-blur-md transition-all duration-200 cursor-pointer ${
                      isLit
                        ? "border-[var(--accent-marigold)] bg-[var(--ink-primary)] text-[var(--surface-page)] -translate-y-1 shadow-lg"
                        : "border-[var(--border-strong)]/85 bg-[var(--surface-paper)]/90 text-[var(--ink-primary)] hover:-translate-y-0.5 hover:border-[var(--accent-coral)]"
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: door.accentHex }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[9px] tracking-[0.12em] uppercase opacity-75">
                        {door.number}
                      </span>
                    </div>
                    <span className="mt-0.5 font-[family-name:var(--font-manrope)] text-[11px] sm:text-xs font-bold leading-tight">
                      {door.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        fallbackNode
      )}

      {/* Live Door Indicator Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--surface-recessed)]/65 px-4 sm:px-6 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="h-2 w-2 rounded-full shrink-0"
            style={{
              backgroundColor: activeHoverMeta?.accentHex ?? "#183B3A",
            }}
            aria-hidden="true"
          />
          <p className="font-mono text-[11px] text-[var(--ink-primary)] truncate">
            {activeHoverMeta
              ? `Door ${activeHoverMeta.number} · ${activeHoverMeta.title} — ${activeHoverMeta.tagline}`
              : "Select a doorway to open its space"}
          </p>
        </div>
        <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--accent-coral-ink)] shrink-0">
          {activeHoverMeta ? activeHoverMeta.architecturalCue : "Four Interactive Chambers"}
        </span>
      </div>
    </div>
  );
}
