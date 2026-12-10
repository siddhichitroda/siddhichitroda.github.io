"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { type PointerEvent, type TouchEvent, useEffect, useRef, useState } from "react";

interface ProfileCutoutProps {
  className?: string;
}

const PORTRAIT_WIDTH = 798;
const PORTRAIT_HEIGHT = 1292;

/**
 * Displays Siddhi's real transparent cutout naturally inside the Hero foreground
 * with a feathered ~80px cursor-local blazer spotlight clipped strictly to the pixel mask.
 */
export function ProfileCutout({ className = "" }: ProfileCutoutProps) {
  const prefersReducedMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const spotScreenRef = useRef<HTMLDivElement>(null);
  const spotColorRef = useRef<HTMLDivElement>(null);
  const maskPixelsRef = useRef<{
    width: number;
    height: number;
    data: Uint8ClampedArray;
  } | null>(null);

  const [isSpotActive, setIsSpotActive] = useState(false);

  // Decode pixel-exact blazer mask once offscreen for surgical pixel-level hover detection
  useEffect(() => {
    let active = true;
    const maskImg = new window.Image();
    maskImg.src = "/images/profile/siddhi-blazer-mask.png";
    maskImg.onload = () => {
      if (!active) return;
      const offscreen = document.createElement("canvas");
      offscreen.width = maskImg.naturalWidth || PORTRAIT_WIDTH;
      offscreen.height = maskImg.naturalHeight || PORTRAIT_HEIGHT;
      const ctx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(maskImg, 0, 0);
      const imgData = ctx.getImageData(0, 0, offscreen.width, offscreen.height);
      maskPixelsRef.current = {
        width: offscreen.width,
        height: offscreen.height,
        data: imgData.data,
      };
    };

    return () => {
      active = false;
    };
  }, []);

  const updateSpotAtPoint = (clientX: number, clientY: number) => {
    const frameEl = frameRef.current;
    const maskInfo = maskPixelsRef.current;
    if (!frameEl || !maskInfo) {
      setIsSpotActive(false);
      return;
    }

    const rect = frameEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const localX = clientX - rect.left;
    const localY = clientY - rect.top;

    if (localX < 0 || localY < 0 || localX > rect.width || localY > rect.height) {
      setIsSpotActive(false);
      return;
    }

    const px = Math.min(
      maskInfo.width - 1,
      Math.max(0, Math.floor((localX / rect.width) * maskInfo.width))
    );
    const py = Math.min(
      maskInfo.height - 1,
      Math.max(0, Math.floor((localY / rect.height) * maskInfo.height))
    );

    const alpha = maskInfo.data[(py * maskInfo.width + px) * 4 + 3];
    if (alpha <= 42) {
      setIsSpotActive(false);
      return;
    }

    const pxCoord = `${localX.toFixed(1)}px`;
    const pyCoord = `${localY.toFixed(1)}px`;
    spotScreenRef.current?.style.setProperty("--spot-x", pxCoord);
    spotScreenRef.current?.style.setProperty("--spot-y", pyCoord);
    spotColorRef.current?.style.setProperty("--spot-x", pxCoord);
    spotColorRef.current?.style.setProperty("--spot-y", pyCoord);
    setIsSpotActive(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    updateSpotAtPoint(e.clientX, e.clientY);
  };

  const handlePointerLeave = () => {
    setIsSpotActive(false);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      updateSpotAtPoint(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      updateSpotAtPoint(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchEnd = () => {
    setIsSpotActive(false);
  };

  const entranceProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24, scale: 0.985 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
      };

  const maskStyles = {
    maskImage: "url(/images/profile/siddhi-blazer-mask.png)",
    WebkitMaskImage: "url(/images/profile/siddhi-blazer-mask.png)",
    maskSize: "100% 100%",
    WebkitMaskSize: "100% 100%",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
  } as const;

  return (
    <motion.div
      {...entranceProps}
      className={`relative select-none w-full max-w-[330px] sm:max-w-[390px] lg:max-w-[440px] mx-auto ${className}`}
    >
      {/* Floating Portrait Cutout standing cleanly in the foreground without background cards or circles */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 6.8, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative w-full"
      >
        {/* Subtle Floor Depth Shadow directly beneath waist base */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 left-1/2 h-6 w-[72%] -translate-x-1/2 rounded-full bg-[#183B3A]/20 blur-lg dark:bg-black/45"
        />

        <div
          ref={frameRef}
          data-testid="portrait-cutout-frame"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          className="relative w-full overflow-hidden touch-pan-y"
          style={{ aspectRatio: `${PORTRAIT_WIDTH} / ${PORTRAIT_HEIGHT}` }}
        >
          {/* Base Untouched Real Portrait Cutout */}
          <Image
            src="/images/profile/siddhi-cutout.png"
            alt="Siddhi Chitroda wearing a black blazer"
            width={PORTRAIT_WIDTH}
            height={PORTRAIT_HEIGHT}
            priority
            className="relative z-10 block h-full w-full object-contain drop-shadow-[0_18px_32px_rgba(24,59,58,0.16)] dark:drop-shadow-[0_22px_36px_rgba(0,0,0,0.45)]"
          />

          {/* Feathered ~84px Radial Brush Spot Clipped Strictly to Blazer Pixels (--suit-hover-color) */}
          <div
            ref={spotScreenRef}
            aria-hidden="true"
            data-testid="blazer-spotlight-overlay"
            data-active={isSpotActive ? "true" : "false"}
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200 ease-out"
            style={{
              opacity: isSpotActive ? 0.94 : 0,
              mixBlendMode: "screen",
              backgroundImage:
                "radial-gradient(circle 84px at var(--spot-x, -200px) var(--spot-y, -200px), color-mix(in srgb, var(--suit-hover-color, #70263D) 94%, transparent) 0%, color-mix(in srgb, var(--suit-hover-color, #70263D) 56%, transparent) 46%, transparent 80%)",
              ...maskStyles,
            }}
          />

          {/* Subtle Chromatic Depth Pass Matching Feathered Brush */}
          <div
            ref={spotColorRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200 ease-out"
            style={{
              opacity: isSpotActive ? 0.38 : 0,
              mixBlendMode: "color",
              backgroundImage:
                "radial-gradient(circle 84px at var(--spot-x, -200px) var(--spot-y, -200px), var(--suit-hover-color, #70263D) 0%, transparent 78%)",
              ...maskStyles,
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
