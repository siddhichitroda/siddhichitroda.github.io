"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import {
  type PointerEvent,
  type TouchEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

interface ProfileCutoutProps {
  className?: string;
}

const PORTRAIT_WIDTH = 798;
const PORTRAIT_HEIGHT = 1292;

/**
 * Renders Siddhi's real transparent cutout starting in editorial monochrome (grayscale)
 * and smoothly revealing the original full-color photograph inside a soft radial spotlight
 * tracked across both the silhouette and a generous surrounding pointer halo.
 */
export function ProfileCutout({ className = "" }: ProfileCutoutProps) {
  const prefersReducedMotion = useReducedMotion();
  const interactionZoneRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const colorLayerRef = useRef<HTMLDivElement>(null);

  const [isRevealActive, setIsRevealActive] = useState(false);

  const lerpStateRef = useRef({
    targetX: -300,
    targetY: -300,
    curX: -300,
    curY: -300,
    active: false,
    rafId: null as number | null,
  });

  const applyMaskStyles = useCallback(
    (x: number, y: number, radiusPx: number) => {
      const layer = colorLayerRef.current;
      if (!layer) return;
      layer.style.setProperty("--reveal-x", `${x.toFixed(1)}px`);
      layer.style.setProperty("--reveal-y", `${y.toFixed(1)}px`);
      layer.style.setProperty("--reveal-r", `${radiusPx.toFixed(0)}px`);
    },
    []
  );

  const stopLerp = useCallback(() => {
    const s = lerpStateRef.current;
    if (s.rafId !== null) {
      window.cancelAnimationFrame(s.rafId);
      s.rafId = null;
    }
  }, []);

  useEffect(() => {
    return () => stopLerp();
  }, [stopLerp]);

  const startLerp = useCallback(() => {
    const s = lerpStateRef.current;
    if (s.rafId !== null) return;

    const step = () => {
      const frame = frameRef.current;
      const radius = frame
        ? Math.min(130, Math.max(85, frame.getBoundingClientRect().width * 0.27))
        : 112;

      s.curX += (s.targetX - s.curX) * 0.28;
      s.curY += (s.targetY - s.curY) * 0.28;
      applyMaskStyles(s.curX, s.curY, radius);

      const dx = Math.abs(s.targetX - s.curX);
      const dy = Math.abs(s.targetY - s.curY);

      if (!s.active && dx < 0.5 && dy < 0.5) {
        s.rafId = null;
        return;
      }

      if (dx < 0.35 && dy < 0.35) {
        s.curX = s.targetX;
        s.curY = s.targetY;
        applyMaskStyles(s.curX, s.curY, radius);
        s.rafId = null;
        return;
      }

      s.rafId = window.requestAnimationFrame(step);
    };

    s.rafId = window.requestAnimationFrame(step);
  }, [applyMaskStyles]);

  const updatePoint = (clientX: number, clientY: number) => {
    const frameEl = frameRef.current;
    if (!frameEl) return;

    const rect = frameEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    const radius = Math.min(130, Math.max(85, rect.width * 0.27));

    const s = lerpStateRef.current;
    if (!s.active) {
      s.curX = localX;
      s.curY = localY;
      applyMaskStyles(localX, localY, radius);
    }

    s.active = true;
    s.targetX = localX;
    s.targetY = localY;
    setIsRevealActive(true);

    if (prefersReducedMotion) {
      s.curX = localX;
      s.curY = localY;
      applyMaskStyles(localX, localY, radius);
    } else {
      startLerp();
    }
  };

  const deactivateReveal = () => {
    lerpStateRef.current.active = false;
    setIsRevealActive(false);
    stopLerp();
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    updatePoint(e.clientX, e.clientY);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      updatePoint(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      updatePoint(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const entranceProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 22, scale: 0.985 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <motion.div
      {...entranceProps}
      className={`relative select-none w-full max-w-[350px] sm:max-w-[410px] lg:max-w-[465px] mx-auto ${className}`}
    >
      {/* Subtle grounded contact shadow beneath cutout waist */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 left-1/2 h-6 w-[74%] -translate-x-1/2 rounded-full bg-[#1A1818]/18 blur-xl dark:bg-black/55"
      />

      {/* Expanded surrounding interaction halo so moving near Siddhi initiates smooth color reveal */}
      <div
        ref={interactionZoneRef}
        data-testid="portrait-cutout-zone"
        onPointerMove={handlePointerMove}
        onPointerLeave={deactivateReveal}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={deactivateReveal}
        onTouchCancel={deactivateReveal}
        className="relative -mx-8 -mt-8 px-8 pt-8 touch-pan-y"
      >
        <div
          ref={frameRef}
          data-testid="portrait-cutout-frame"
          className="relative w-full overflow-hidden"
          style={{ aspectRatio: `${PORTRAIT_WIDTH} / ${PORTRAIT_HEIGHT}` }}
        >
          {/* Layer 1 (Default): Original Portrait Rendered Completely Monochrome / Grayscale */}
          <Image
            src="/images/profile/siddhi-cutout.png"
            alt="Siddhi Chitroda wearing a black blazer"
            width={PORTRAIT_WIDTH}
            height={PORTRAIT_HEIGHT}
            priority
            data-testid="portrait-grayscale-base"
            className="relative z-10 block h-full w-full object-contain drop-shadow-[0_18px_32px_rgba(26,24,24,0.16)] dark:drop-shadow-[0_22px_36px_rgba(0,0,0,0.45)]"
            style={{
              filter: "grayscale(1) contrast(1.06) brightness(1.02)",
            }}
          />

          {/* Layer 2: Authentic Full-Color Portrait Masked Inside Feathered Cursor Spotlight */}
          <div
            ref={colorLayerRef}
            aria-hidden="true"
            data-testid="portrait-color-reveal"
            data-active={isRevealActive ? "true" : "false"}
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 ease-out"
            style={{
              opacity: isRevealActive ? 1 : 0,
              maskImage:
                "radial-gradient(ellipse var(--reveal-r, 112px) calc(var(--reveal-r, 112px) * 1.14) at var(--reveal-x, -260px) var(--reveal-y, -260px), #000 0%, rgba(0,0,0,0.88) 40%, rgba(0,0,0,0.34) 70%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse var(--reveal-r, 112px) calc(var(--reveal-r, 112px) * 1.14) at var(--reveal-x, -260px) var(--reveal-y, -260px), #000 0%, rgba(0,0,0,0.88) 40%, rgba(0,0,0,0.34) 70%, transparent 100%)",
            }}
          >
            <Image
              src="/images/profile/siddhi-cutout.png"
              alt=""
              width={PORTRAIT_WIDTH}
              height={PORTRAIT_HEIGHT}
              priority
              className="block h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
