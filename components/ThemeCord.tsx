"use client";

import { useTheme } from "next-themes";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const emptySubscribe = () => () => {};

function subscribeResize(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("resize", cb, { passive: true });
  return () => window.removeEventListener("resize", cb);
}

function getIsMobileWidth() {
  if (typeof window === "undefined") return false;
  return window.innerWidth < 640;
}

function subscribeReducedMotion(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const PULL_THRESHOLD_PX = 42;
const MAX_STRETCH_PX = 96;

export function ThemeCord() {
  const { resolvedTheme, setTheme } = useTheme();
  const uid = useId().replace(/:/g, "");

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isCompactMobile = useSyncExternalStore(
    subscribeResize,
    getIsMobileWidth,
    () => false
  );
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const isDark = mounted ? resolvedTheme === "dark" : false;
  const restLength = isCompactMobile ? 74 : 194;

  const [stretch, setStretch] = useState(0);
  const [swayX, setSwayX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [thresholdCrossed, setThresholdCrossed] = useState(false);

  const themeRef = useRef(isDark);
  useEffect(() => {
    themeRef.current = isDark;
  }, [isDark]);

  const springRef = useRef({
    y: 0,
    vy: 0,
    x: 0,
    vx: 0,
    active: false,
  });
  const rafRef = useRef<number | null>(null);

  const dragRef = useRef<{
    pointerId: number | null;
    startX: number;
    startY: number;
    maxMoved: number;
    triggered: boolean;
  }>({
    pointerId: null,
    startX: 0,
    startY: 0,
    maxMoved: 0,
    triggered: false,
  });

  const toggleTheme = useCallback(() => {
    setTheme(themeRef.current ? "light" : "dark");
  }, [setTheme]);

  const startSpringLoop = useCallback(() => {
    if (reducedMotion) {
      springRef.current = { y: 0, vy: 0, x: 0, vx: 0, active: false };
      setStretch(0);
      setSwayX(0);
      return;
    }

    if (rafRef.current !== null) return;
    springRef.current.active = true;

    const tick = () => {
      const s = springRef.current;
      // Underdamped spring constants for natural lamp-cord bounce & pendulum settle
      const stiffnessY = 0.22;
      const dampingY = 0.78;
      const stiffnessX = 0.11;
      const dampingX = 0.88;

      s.vy = (s.vy + -s.y * stiffnessY) * dampingY;
      s.y += s.vy;

      s.vx = (s.vx + -s.x * stiffnessX) * dampingX;
      s.x += s.vx;

      setStretch(s.y);
      setSwayX(s.x);

      const settled =
        Math.abs(s.y) < 0.14 &&
        Math.abs(s.vy) < 0.14 &&
        Math.abs(s.x) < 0.14 &&
        Math.abs(s.vx) < 0.14;

      if (settled) {
        s.y = 0;
        s.vy = 0;
        s.x = 0;
        s.vx = 0;
        s.active = false;
        setStretch(0);
        setSwayX(0);
        rafRef.current = null;
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [reducedMotion]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const triggerPullImpulse = useCallback(() => {
    if (reducedMotion) return;
    springRef.current.y = Math.max(springRef.current.y, 26);
    springRef.current.vy = 9.5;
    springRef.current.vx = (Math.random() > 0.5 ? 1 : -1) * 3.4;
    startSpringLoop();
  }, [reducedMotion, startSpringLoop]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Synthetic event fallback
    }

    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      maxMoved: 0,
      triggered: false,
    };
    setIsDragging(true);
    setThresholdCrossed(false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!isDragging || drag.pointerId !== e.pointerId) return;

    const rawDx = e.clientX - drag.startX;
    const rawDy = e.clientY - drag.startY;
    drag.maxMoved = Math.max(drag.maxMoved, Math.hypot(rawDx, rawDy));

    // Progressive cord resistance downward + soft natural side deflection
    const nextStretch =
      rawDy > 0
        ? Math.min(MAX_STRETCH_PX, rawDy * 0.72)
        : Math.max(-10, rawDy * 0.22);
    const nextSway = Math.max(-28, Math.min(28, rawDx * 0.42));

    springRef.current.y = nextStretch;
    springRef.current.x = nextSway;
    setStretch(nextStretch);
    setSwayX(nextSway);

    if (nextStretch >= PULL_THRESHOLD_PX && !drag.triggered) {
      drag.triggered = true;
      setThresholdCrossed(true);
      toggleTheme();
    }
  };

  const finishDrag = (
    e: React.PointerEvent<HTMLButtonElement>,
    cancelled = false
  ) => {
    const drag = dragRef.current;
    if (!isDragging || drag.pointerId !== e.pointerId) return;

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore synthetic events
    }

    const wasQuickTap = !cancelled && drag.maxMoved < 7 && !drag.triggered;

    drag.pointerId = null;
    setIsDragging(false);
    setThresholdCrossed(false);

    if (wasQuickTap) {
      toggleTheme();
      triggerPullImpulse();
    } else {
      startSpringLoop();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleTheme();
      triggerPullImpulse();
    }
  };

  const currentLength = restLength + Math.max(-10, stretch);
  const knobX = 32 + swayX;
  const knobY = currentLength;
  // Subtle natural bend midway down rope when displaced laterally or bouncing vertically
  const bendX = 32 + swayX * 0.42 + (isDragging ? 0 : Math.sin(stretch * 0.08) * 1.4);
  const bendY = currentLength * 0.52;

  const ropePath = `M 32 14 Q ${bendX.toFixed(1)} ${bendY.toFixed(1)} ${knobX.toFixed(1)} ${knobY.toFixed(1)}`;
  const shadowPath = `M 35 16 Q ${(bendX + 4.5).toFixed(1)} ${bendY.toFixed(1)} ${(knobX + 5).toFixed(1)} ${(knobY + 4).toFixed(1)}`;

  const woodGradId = `woodKnob-${uid}`;
  const mountGradId = `mountBar-${uid}`;
  const ferruleGradId = `brassRing-${uid}`;
  const braidGradId = `braidCord-${uid}`;
  const dropShadowId = `cordDropShadow-${uid}`;

  const totalSvgHeight = restLength + MAX_STRETCH_PX + 64;

  return (
    <div className="pointer-events-none fixed top-0 right-1.5 sm:right-5 z-[55] select-none overflow-visible">
      <div className="relative w-16">
        {/* Micro Tooltip anchored to the left of the wooden handle */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-full mr-1 whitespace-nowrap rounded-full border border-[var(--border-hairline)] bg-[var(--surface-paper)]/96 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--ink-primary)] shadow-sm transition-all duration-200 ${
            isHovered || isDragging
              ? "translate-x-0 opacity-100"
              : "translate-x-1.5 opacity-0"
          }`}
          style={{ top: `${Math.round(knobY + 8)}px` }}
        >
          {isDragging
            ? thresholdCrossed
              ? isDark
                ? "Dark Active"
                : "Light Active"
              : "Pull Down"
            : isDark
              ? "Pull · Light Mode"
              : "Pull · Dark Mode"}
        </span>

        {/* Visible Full Ceiling Fixture + Braided Rope Rendering */}
        <svg
          width="64"
          height={totalSvgHeight}
          viewBox={`0 0 64 ${totalSvgHeight}`}
          fill="none"
          aria-hidden="true"
          className="pointer-events-none block w-16 overflow-visible"
        >
          <defs>
            {/* Turned walnut ceiling block gradient */}
            <linearGradient id={mountGradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B2313" />
              <stop offset="32%" stopColor="#855635" />
              <stop offset="68%" stopColor="#633D22" />
              <stop offset="100%" stopColor="#261409" />
            </linearGradient>

            {/* Brass ferrule metallic collar */}
            <linearGradient id={ferruleGradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7C5E32" />
              <stop offset="35%" stopColor="#EAD2A4" />
              <stop offset="70%" stopColor="#BA965A" />
              <stop offset="100%" stopColor="#5D4420" />
            </linearGradient>

            {/* Realistic white/cream cotton cord shading */}
            <linearGradient id={braidGradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#CFC8BE" />
              <stop offset="40%" stopColor="#FCFBF9" />
              <stop offset="78%" stopColor="#E4DED5" />
              <stop offset="100%" stopColor="#9A9086" />
            </linearGradient>

            {/* Sculpted walnut acorn finial 3D highlight */}
            <radialGradient id={woodGradId} cx="36%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#BA8358" />
              <stop offset="28%" stopColor="#8E5834" />
              <stop offset="70%" stopColor="#552F17" />
              <stop offset="100%" stopColor="#261207" />
            </radialGradient>

            <filter id={dropShadowId} x="-40%" y="-20%" width="200%" height="180%">
              <feDropShadow
                dx="3"
                dy="5"
                stdDeviation="3.2"
                floodColor="#000000"
                floodOpacity={isDark ? "0.52" : "0.22"}
              />
            </filter>
          </defs>

          {/* Soft Wall Cast Shadow Behind Braided Cord */}
          <path
            d={shadowPath}
            stroke={isDark ? "rgba(0,0,0,0.45)" : "rgba(26,24,24,0.14)"}
            strokeWidth="5.5"
            strokeLinecap="round"
            style={{ filter: "blur(2.5px)" }}
          />

          {/* Top Walnut Wooden Mounting Bar + Brass Grommet at Ceiling Edge */}
          <rect
            x="17"
            y="0"
            width="30"
            height="7"
            rx="1.5"
            fill={`url(#${mountGradId})`}
          />
          <rect
            x="23"
            y="7"
            width="18"
            height="5"
            rx="2"
            fill={`url(#${mountGradId})`}
          />
          <rect
            x="27"
            y="11"
            width="10"
            height="4"
            rx="1.5"
            fill={`url(#${ferruleGradId})`}
          />

          {/* Multi-Layered Realistic Braided Cotton Cord */}
          <path
            d={ropePath}
            stroke={`url(#${braidGradId})`}
            strokeWidth="4.4"
            strokeLinecap="round"
          />
          {/* Braided diagonal weave highlights */}
          <path
            d={ropePath}
            stroke="#FAF8F4"
            strokeWidth="2.1"
            strokeDasharray="3.2 4.4"
            strokeLinecap="round"
            opacity="0.95"
          />
          {/* Braided recessed twist creases */}
          <path
            d={ropePath}
            stroke="#877D73"
            strokeWidth="1.5"
            strokeDasharray="2 5.6"
            strokeDashoffset="2.4"
            strokeLinecap="round"
            opacity="0.58"
          />

          {/* Pull Finial Handle */}
          <g
            transform={`translate(${knobX.toFixed(1)}, ${knobY.toFixed(1)})`}
            filter={`url(#${dropShadowId})`}
          >
            {/* Brass crimp collar connecting cord to walnut handle */}
            <rect
              x="-5"
              y="-3"
              width="10"
              height="6.5"
              rx="2"
              fill={`url(#${ferruleGradId})`}
            />

            {/* Turned Wooden Acorn / Teardrop Body */}
            <path
              d="M 0 3.2 C 8.4 6.4 10.6 18.2 7.6 26.8 C 5.8 31.8 2.8 34.4 0 34.4 C -2.8 34.4 -5.8 31.8 -7.6 26.8 C -10.6 18.2 -8.4 6.4 0 3.2 Z"
              fill={`url(#${woodGradId})`}
            />

            {/* Subtle Turned Lathe Grooves */}
            <path
              d="M -6.2 10.5 Q 0 12 6.2 10.5"
              stroke="rgba(255,235,215,0.22)"
              strokeWidth="0.9"
              fill="none"
            />
            <path
              d="M -7.6 24 Q 0 25.8 7.6 24"
              stroke="rgba(20,10,4,0.34)"
              strokeWidth="0.9"
              fill="none"
            />

            {/* Specular highlight cheek */}
            <ellipse
              cx="-3.4"
              cy="17"
              rx="1.9"
              ry="6.8"
              transform="rotate(-8 -3.4 17)"
              fill="rgba(255,244,230,0.24)"
            />

            {/* Bottom Walnut / Brass Stud End */}
            <circle cx="0" cy="35.6" r="2.1" fill={`url(#${ferruleGradId})`} />
          </g>
        </svg>

        {/* Precision Hit Button Tracking Knob Position (keeps upper Navbar links completely unobstructed) */}
        <button
          type="button"
          data-testid="theme-cord"
          role="switch"
          aria-checked={isDark}
          aria-label={
            isDark
              ? "Theme pull rope. Currently dark mode. Pull down or press Enter to switch to light mode."
              : "Theme pull rope. Currently light mode. Pull down or press Enter to switch to dark mode."
          }
          title="Pull rope or click to switch theme"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(e) => finishDrag(e, false)}
          onPointerCancel={(e) => finishDrag(e, true)}
          onKeyDown={handleKeyDown}
          className={`pointer-events-auto absolute h-16 w-14 -translate-x-1/2 -translate-y-1/2 touch-none rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-coral)] ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{
            left: `${knobX.toFixed(1)}px`,
            top: `${Math.round(knobY + 18)}px`,
            WebkitTapHighlightColor: "transparent",
          }}
        >
          <span className="sr-only">Toggle color theme</span>
        </button>
      </div>
    </div>
  );
}
