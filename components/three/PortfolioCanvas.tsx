"use client";

import { ArrowUpRight, CheckCircle2, Eye, RotateCcw } from "lucide-react";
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
  enteringDoor: DomainDoorId | null;
  fadingOut: boolean;
  onHoverDoor: (id: DomainDoorId | null) => void;
  onSelectDoor: (id: DomainDoorId) => void;
  onEnterComplete: (id: DomainDoorId) => void;
}

/**
 * Viewport-gated architectural 3D gallery stage with integrated floating pre-entry hover preview
 * and smooth doorway walk-through navigation.
 */
export function PortfolioCanvas({
  hoveredDoor,
  enteringDoor,
  fadingOut,
  onHoverDoor,
  onSelectDoor,
  onEnterComplete,
}: PortfolioCanvasProps) {
  const { resolvedTheme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const webglReady = useSyncExternalStore(
    emptySubscribe,
    detectWebGLSupport,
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

  const [contextLost, setContextLost] = useState(false);
  const [hasApproached, setHasApproached] = useState(false);
  const [isInViewport, setIsInViewport] = useState(false);
  const [manualModeOverride, setManualModeOverride] = useState<
    "auto" | "webgl" | "fallback"
  >("auto");

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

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

  const preferWebGL =
    manualModeOverride === "webgl"
      ? true
      : manualModeOverride === "fallback"
      ? false
      : tier !== "mobile";

  const canRenderWebGL = webglSupported && preferWebGL && hasApproached;
  const hoveredMeta = DOMAIN_DOORS.find((d) => d.id === hoveredDoor);
  const activeMeta = DOMAIN_DOORS.find(
    (d) => d.id === (enteringDoor ?? hoveredDoor)
  );
  // Position pre-entry info on opposite horizontal half from hovered door so hovered doorway remains unobstructed
  const alignPreviewRight =
    hoveredDoor === "build-lab" || hoveredDoor === "ai-lab";

  useEffect(() => {
    if (!enteringDoor || canRenderWebGL) return;
    const timer = window.setTimeout(
      () => onEnterComplete(enteringDoor),
      reducedMotion ? 80 : 480
    );
    return () => window.clearTimeout(timer);
  }, [enteringDoor, canRenderWebGL, reducedMotion, onEnterComplete]);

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
      enteringDoor={enteringDoor}
      onHoverDoor={onHoverDoor}
      onSelectDoor={onSelectDoor}
    />
  );

  return (
    <div
      ref={containerRef}
      data-testid="architectural-world-stage"
      aria-label="Interactive 3D architectural hallway featuring four domain doors"
      className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-paper)] shadow-[0_28px_60px_-28px_rgba(26,24,24,0.28)] dark:shadow-[0_32px_68px_-24px_rgba(0,0,0,0.7)] transition-colors duration-300"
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
              ? "Hover Any Arch to Preview · Click to Enter"
              : "Tap Any Arch to Enter"}
          </span>

          {webglSupported && !enteringDoor && (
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

      {/* Main Unobstructed 3D Corridor Stage or CSS-3D Fallback */}
      <div className="relative">
        {canRenderWebGL ? (
          <div className="relative h-[430px] sm:h-[490px] lg:h-[530px] w-full">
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
                enteringDoor={enteringDoor}
                onHoverDoor={onHoverDoor}
                onSelectDoor={onSelectDoor}
                onEnterComplete={onEnterComplete}
                onContextLost={() => setContextLost(true)}
              />
            </CanvasErrorBoundary>

            {/* Integrated Floating Pre-Entry Hover Preview Overlay (sits opposite hovered doorway) */}
            {hoveredMeta && !enteringDoor && (
              <div
                data-testid="door-hover-preview"
                aria-hidden="true"
                className={`pointer-events-none hidden md:block absolute top-1/2 -translate-y-1/2 z-10 w-[340px] lg:w-[390px] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-paper)]/92 p-6 shadow-2xl backdrop-blur-md transition-all duration-200 ${
                  alignPreviewRight ? "right-8 lg:right-12" : "left-8 lg:left-12"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--accent-coral-ink)]">
                    DOOR {hoveredMeta.number} · {hoveredMeta.accentLabel}
                  </span>
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: hoveredMeta.accentHex }}
                  />
                </div>

                <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                  {hoveredMeta.title}
                </h3>
                <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--accent-coral-ink)]">
                  {hoveredMeta.tagline}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[var(--border-hairline)] pt-3.5">
                  {hoveredMeta.items.slice(0, 5).map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-[var(--ink-primary)]"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-[var(--accent-coral-ink)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-primary)]">
                  <span>Click door to enter</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </div>
            )}
          </div>
        ) : (
          fallbackNode
        )}

        {/* Smooth Doorway Threshold Veil at Peak of Pass-Through Animation */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-200 ${
            fadingOut ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundColor: isDark ? "#1A1818" : "#E8E4E0",
          }}
        />
      </div>

      {/* Integrated Architectural Door Threshold Directory Bar (keyboard & touch accessible) */}
      <div className="border-t border-[var(--border-hairline)] bg-[var(--surface-paper)] px-3 sm:px-6 py-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {DOMAIN_DOORS.map((door) => {
            const isHighlighted =
              hoveredDoor === door.id || enteringDoor === door.id;
            return (
              <button
                key={door.id}
                type="button"
                disabled={Boolean(enteringDoor)}
                onMouseEnter={() => onHoverDoor(door.id)}
                onMouseLeave={() => onHoverDoor(null)}
                onClick={() => onSelectDoor(door.id)}
                data-testid={`door-plaque-${door.id}`}
                className={`group flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition-all duration-200 cursor-pointer disabled:cursor-wait ${
                  isHighlighted
                    ? "border-[var(--accent-coral)] bg-[var(--btn-bg)] text-[var(--btn-fg)] shadow-sm"
                    : "border-[var(--border-hairline)] bg-[var(--surface-page)]/75 text-[var(--ink-primary)] hover:border-[var(--accent-coral)]"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: door.accentHex }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[9.5px] tracking-[0.12em] uppercase opacity-75">
                      {door.number}
                    </span>
                  </div>
                  <span className="mt-0.5 block truncate font-[family-name:var(--font-manrope)] text-xs font-bold">
                    {door.title}
                  </span>
                </div>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 opacity-65 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Live Hallway Status Bar */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-hairline)]/70">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="h-2 w-2 rounded-full shrink-0"
              style={{
                backgroundColor: activeMeta?.accentHex ?? "#22304A",
              }}
              aria-hidden="true"
            />
            <p className="font-mono text-[11px] text-[var(--ink-primary)] truncate">
              {enteringDoor && activeMeta
                ? `Opening Door ${activeMeta.number} · Walking into ${activeMeta.title}...`
                : activeMeta
                ? `Door ${activeMeta.number} · ${activeMeta.title} — ${activeMeta.tagline}`
                : "Hover any doorway to peek inside its space, click to enter"}
            </p>
          </div>
          <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--accent-coral-ink)] shrink-0">
            {activeMeta ? "Click Door to Enter" : "Four Dedicated Studios"}
          </span>
        </div>
      </div>
    </div>
  );
}
