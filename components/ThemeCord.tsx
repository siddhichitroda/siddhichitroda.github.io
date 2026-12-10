"use client";

import { useTheme } from "next-themes";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const emptySubscribe = () => () => {};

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

const BASE_CORD_LENGTH = 56;
const PULL_THRESHOLD_PX = 36;
const MAX_STRETCH_PX = 62;

export function ThemeCord() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const isDark = mounted ? resolvedTheme === "dark" : false;

  const [stretch, setStretch] = useState(0);
  const [swayX, setSwayX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [thresholdCrossed, setThresholdCrossed] = useState(false);

  const themeRef = useRef(isDark);
  useEffect(() => {
    themeRef.current = isDark;
  }, [isDark]);

  // Physics refs for damped spring release & click recoil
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
      // Spring stiffness + damping tuned for crisp lamp-cord snap
      const stiffnessY = 0.24;
      const dampingY = 0.76;
      const stiffnessX = 0.14;
      const dampingX = 0.84;

      s.vy = (s.vy + -s.y * stiffnessY) * dampingY;
      s.y += s.vy;

      s.vx = (s.vx + -s.x * stiffnessX) * dampingX;
      s.x += s.vx;

      setStretch(s.y);
      setSwayX(s.x);

      const settled =
        Math.abs(s.y) < 0.12 &&
        Math.abs(s.vy) < 0.12 &&
        Math.abs(s.x) < 0.12 &&
        Math.abs(s.vx) < 0.12;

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
    springRef.current.y = Math.max(springRef.current.y, 18);
    springRef.current.vy = 7.5;
    springRef.current.vx = (Math.random() > 0.5 ? 1 : -1) * 1.6;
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
      // Safe fallback on synthetic pointer events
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

    // Nonlinear resistance downward so it feels taut like a braided cord
    const nextStretch =
      rawDy > 0
        ? Math.min(MAX_STRETCH_PX, rawDy * 0.74)
        : Math.max(-6, rawDy * 0.18);
    const nextSway = Math.max(-18, Math.min(18, rawDx * 0.36));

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

  const finishDrag = (e: React.PointerEvent<HTMLButtonElement>, cancelled = false) => {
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

  const currentLength = BASE_CORD_LENGTH + Math.max(-6, stretch);
  const beadX = 22 + swayX;
  const beadY = currentLength;
  const ctrlX = 22 + swayX * 0.45;
  const ctrlY = currentLength * 0.52;
  const pullProgress = Math.max(0, Math.min(1, stretch / PULL_THRESHOLD_PX));

  return (
    <div className="pointer-events-none relative h-16 w-10 shrink-0 select-none overflow-visible">
      {/* Left-side micro tooltip positioned next to finial so right viewport edge never clips */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-full mr-1.5 whitespace-nowrap rounded-full border border-[var(--border-hairline)] bg-[var(--surface-paper)]/95 px-2.5 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-[var(--ink-primary)] shadow-sm transition-all duration-200 ${
          isHovered || isDragging
            ? "translate-x-0 opacity-100"
            : "translate-x-1 opacity-0"
        }`}
        style={{ top: `${Math.max(46, beadY - 2)}px` }}
      >
        {isDragging
          ? thresholdCrossed
            ? isDark
              ? "Dark Active"
              : "Light Active"
            : "Release to switch"
          : isDark
            ? "Pull · Light"
            : "Pull · Dark"}
      </span>

      <button
        type="button"
        data-testid="theme-cord"
        role="switch"
        aria-checked={isDark}
        aria-label={
          isDark
            ? "Theme pull cord. Currently dark theme. Pull down or click to switch to light theme."
            : "Theme pull cord. Currently light theme. Pull down or click to switch to dark theme."
        }
        title="Pull or click to change theme"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => finishDrag(e, false)}
        onPointerCancel={(e) => finishDrag(e, true)}
        onKeyDown={handleKeyDown}
        className={`pointer-events-auto group relative block w-10 touch-none focus-visible:outline-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        } ${!isDragging && stretch === 0 ? "theme-cord-idle" : ""}`}
        style={{
          height: `${Math.max(88, Math.round(beadY + 32))}px`,
          WebkitTapHighlightColor: "transparent",
        }}
      >
        <svg
          width="44"
          height="136"
          viewBox="0 0 44 136"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none h-[136px] w-full overflow-visible"
        >
          {/* Brass ceiling grommet anchored at top bar edge */}
          <rect
            x="14"
            y="0"
            width="16"
            height="5"
            rx="1.5"
            fill={isDark ? "#DDB25F" : "#183B3A"}
          />
          <circle
            cx="22"
            cy="5.5"
            r="3"
            fill={isDark ? "#284240" : "#FAF4EA"}
            stroke={isDark ? "#DDB25F" : "#183B3A"}
            strokeWidth="1.5"
          />

          {/* Main braided rope */}
          <path
            d={`M 22 6 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${beadX.toFixed(1)} ${beadY.toFixed(1)}`}
            stroke={isDark ? "#D8E4DD" : "#183B3A"}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Subtle twisted twine texture along cord */}
          <path
            d={`M 22 6 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${beadX.toFixed(1)} ${beadY.toFixed(1)}`}
            stroke={isDark ? "#112221" : "#D5A64D"}
            strokeWidth="1.15"
            strokeDasharray="2.5 3.5"
            strokeLinecap="round"
            opacity="0.72"
          />

          {/* Pull progress ring around finial while dragging */}
          {isDragging && (
            <circle
              cx={beadX}
              cy={beadY + 11}
              r={13 + pullProgress * 3}
              stroke={thresholdCrossed ? "#9AA985" : "#D5A64D"}
              strokeWidth="1.25"
              strokeDasharray="3 2.5"
              opacity={0.35 + pullProgress * 0.55}
            />
          )}

          {/* Brass / Wood Turned Pull Finial */}
          <g transform={`translate(${beadX.toFixed(1)}, ${beadY.toFixed(1)})`}>
            {/* Top collar */}
            <rect
              x="-3.5"
              y="-1"
              width="7"
              height="4"
              rx="1.5"
              fill={isDark ? "#DDB25F" : "#D5A64D"}
              stroke={isDark ? "#0F1F1E" : "#183B3A"}
              strokeWidth="1"
            />
            {/* Teardrop turned wood/brass body */}
            <path
              d="M 0 3 C 6.2 5.2 7.2 12.6 5.2 17.8 C 3.9 21 1.8 22.8 0 22.8 C -1.8 22.8 -3.9 21 -5.2 17.8 C -7.2 12.6 -6.2 5.2 0 3 Z"
              fill={isDark ? "#D5A64D" : "#183B3A"}
              stroke={isDark ? "#FAF4EA" : "#CC735B"}
              strokeWidth="1.3"
              className="transition-colors duration-300"
            />
            {/* Inner theme jewel indicator: Moon in dark mode, Sun in light mode */}
            {isDark ? (
              <path
                d="M 1.2 9.4 A 3.4 3.4 0 1 0 3.2 15.2 A 2.6 2.6 0 1 1 1.2 9.4 Z"
                fill="#0F1F1E"
              />
            ) : (
              <circle
                cx="0"
                cy="12.6"
                r="2.9"
                fill="#F1E7D8"
                stroke="#D5A64D"
                strokeWidth="1.2"
              />
            )}
            {/* Bottom brass tip */}
            <circle
              cx="0"
              cy="24.2"
              r="1.9"
              fill={isDark ? "#EC9C85" : "#CC735B"}
            />
          </g>
        </svg>

        {/* Visible keyboard focus halo positioned directly on finial */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 h-9 w-7 rounded-full ring-0 transition-shadow group-focus-visible:ring-2 group-focus-visible:ring-[var(--accent-coral)] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[var(--surface-page)]"
          style={{ top: `${beadY}px` }}
        />
      </button>
    </div>
  );
}
