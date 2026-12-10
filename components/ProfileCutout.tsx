"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Image from "next/image";
import { type PointerEvent, useState } from "react";

interface ProfileCutoutProps {
  className?: string;
}

/**
 * Displays Siddhi's real transparent cutout cleanly inside the foreground of the 3D portfolio world
 * with a pixel-aligned blazer-only color transition (--suit-hover-color) on pointer hover or tap toggle.
 */
export function ProfileCutout({ className = "" }: ProfileCutoutProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isBlazerHovered, setIsBlazerHovered] = useState(false);
  const [isTapLocked, setIsTapLocked] = useState(false);

  const isBlazerTinted = isBlazerHovered || isTapLocked;

  const handleBlazerPointerEnter = (e: PointerEvent<SVGPathElement>) => {
    if (e.pointerType !== "touch") {
      setIsBlazerHovered(true);
    }
  };

  const handleBlazerPointerLeave = (e: PointerEvent<SVGPathElement>) => {
    if (e.pointerType !== "touch") {
      setIsBlazerHovered(false);
    }
  };

  const handleBlazerClick = () => {
    setIsTapLocked((prev) => !prev);
  };

  const entranceProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24, scale: 0.985 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <motion.div
      {...entranceProps}
      className={`relative select-none w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[430px] mx-auto flex flex-col items-center ${className}`}
    >
      {/* Floating Portrait Stack with Exact 1218x1292 Container Box */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 6.5, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative w-full"
      >
        {/* Subtle Grounded Architectural Shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-3 left-1/2 h-8 w-[64%] -translate-x-1/2 rounded-full bg-[var(--forest-teal)]/22 blur-xl dark:bg-black/45"
        />

        {/* Strict 1218x1292 Aspect Box containing ONLY identically aligned portrait/mask layers */}
        <div
          className="relative w-full overflow-hidden"
          style={{ aspectRatio: "1218 / 1292" }}
        >
          {/* Base Real Portrait Cutout (face, hair, skin, shirt, necklace intact) */}
          <Image
            src="/images/profile/siddhi-cutout.png"
            alt="Siddhi Chitroda portrait in black blazer"
            width={1218}
            height={1292}
            priority
            className="relative z-10 block h-full w-full object-fill drop-shadow-[0_18px_32px_rgba(24,59,58,0.18)] dark:drop-shadow-[0_22px_36px_rgba(0,0,0,0.45)]"
          />

          {/* Blazer-Only Pixel Mask Color Overlay (--suit-hover-color) */}
          <div
            aria-hidden="true"
            data-testid="blazer-color-overlay"
            data-active={isBlazerTinted ? "true" : "false"}
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 ease-out"
            style={{
              opacity: isBlazerTinted ? 0.82 : 0,
              backgroundColor: "var(--suit-hover-color, #70263D)",
              mixBlendMode: "screen",
              maskImage: "url(/images/profile/siddhi-blazer-mask.png)",
              WebkitMaskImage: "url(/images/profile/siddhi-blazer-mask.png)",
              maskSize: "100% 100%",
              WebkitMaskSize: "100% 100%",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
            }}
          />

          {/* Depth & Sheen Reinforcement Pass Inside Masked Blazer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 ease-out"
            style={{
              opacity: isBlazerTinted ? 0.36 : 0,
              backgroundColor: "var(--suit-hover-color, #70263D)",
              mixBlendMode: "color",
              maskImage: "url(/images/profile/siddhi-blazer-mask.png)",
              WebkitMaskImage: "url(/images/profile/siddhi-blazer-mask.png)",
              maskSize: "100% 100%",
              WebkitMaskSize: "100% 100%",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
            }}
          />

          {/* Blazer-Only SVG Hit Region mapped 1:1 onto 1218x1292 cutout */}
          <svg
            viewBox="0 0 1218 1292"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-30 h-full w-full"
            aria-hidden="true"
          >
            <path
              d="M240 1080 L230 880 L255 620 L305 515 L390 495 L438 510 L446 660 L460 855 L532 512 L554 655 L575 785 L588 876 L602 876 L625 685 L652 545 L675 520 L692 735 L702 885 L815 882 L845 795 L862 510 L935 555 L965 675 L982 855 L965 1095 L932 1145 L952 1292 L252 1292 L298 1135 Z M720 896 L824 882 L828 922 L775 952 L720 954 Z M390 916 L412 902 L445 907 L440 921 L396 922 Z"
              fill="transparent"
              fillRule="evenodd"
              className="pointer-events-auto cursor-pointer"
              data-testid="blazer-hit-zone"
              onPointerEnter={handleBlazerPointerEnter}
              onPointerLeave={handleBlazerPointerLeave}
              onClick={handleBlazerClick}
            />
          </svg>
        </div>
      </motion.div>

      {/* Clean Touch & Desktop Toggle Pill Positioned Below Cutout Frame */}
      <div className="relative z-40 mt-4 flex items-center justify-center">
        <button
          type="button"
          onClick={() => setIsTapLocked((prev) => !prev)}
          aria-pressed={isTapLocked}
          data-testid="blazer-toggle-button"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-paper)]/95 px-4 py-1.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-primary)] shadow-sm transition-colors hover:border-[var(--accent-coral)] cursor-pointer"
        >
          <Sparkles
            className="h-3 w-3 text-[var(--accent-coral)]"
            aria-hidden="true"
          />
          <span>
            {isBlazerTinted ? "Blazer: Rich Maroon" : "Hover / Tap Blazer"}
          </span>
        </button>
      </div>
    </motion.div>
  );
}
