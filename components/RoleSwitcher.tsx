"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const CALENDAR_PAGES = [
  { index: "01", label: "a Web Developer" },
  { index: "02", label: "a Frontend Developer" },
  { index: "03", label: "an AI Application Builder" },
  { index: "04", label: "a UI/UX Explorer" },
  { index: "05", label: "a Creative Technologist" },
] as const;

const HOLD_MS = 2700;
const FLIP_MS = 740;

/**
 * Physical miniature rectangular desk flip-calendar positioned cleanly alongside Hero sentence.
 * Turns the complete paper page backwards over top spiral twin-loop rings to expose the next page beneath.
 */
export function RoleSwitcher() {
  const prefersReducedMotion = useReducedMotion();
  const [pageIndex, setPageIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [snapReset, setSnapReset] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);

  const timersRef = useRef<{
    hold: number | null;
    flip: number | null;
    raf: number | null;
  }>({
    hold: null,
    flip: null,
    raf: null,
  });

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => {
    const clearAll = () => {
      if (timersRef.current.hold !== null) {
        window.clearTimeout(timersRef.current.hold);
        timersRef.current.hold = null;
      }
      if (timersRef.current.flip !== null) {
        window.clearTimeout(timersRef.current.flip);
        timersRef.current.flip = null;
      }
      if (timersRef.current.raf !== null) {
        window.cancelAnimationFrame(timersRef.current.raf);
        timersRef.current.raf = null;
      }
    };

    if (prefersReducedMotion || !isTabVisible) {
      clearAll();
      return;
    }

    timersRef.current.hold = window.setTimeout(() => {
      setSnapReset(false);
      setIsFlipping(true);

      timersRef.current.flip = window.setTimeout(() => {
        setSnapReset(true);
        setIsFlipping(false);
        setPageIndex((prev) => (prev + 1) % CALENDAR_PAGES.length);
        // Re-enable transitions cleanly on the next painted frame after resetting to 0deg
        timersRef.current.raf = window.requestAnimationFrame(() => {
          setSnapReset(false);
        });
      }, FLIP_MS);
    }, HOLD_MS);

    return clearAll;
  }, [pageIndex, prefersReducedMotion, isTabVisible]);

  const current = CALENDAR_PAGES[pageIndex];
  const next = CALENDAR_PAGES[(pageIndex + 1) % CALENDAR_PAGES.length];

  return (
    <div
      data-testid="role-switcher"
      className="relative mt-3 mb-5 w-full max-w-[430px] sm:max-w-[500px] select-none pt-3.5"
    >
      {/* Polite single-update announcement for assistive tech when role settles */}
      <span className="sr-only" aria-live="polite">
        {current.label}
      </span>

      {/* 3D Desk Perspective Container */}
      <div
        className="relative w-full"
        style={{
          perspective: "1050px",
          perspectiveOrigin: "30% 0%",
        }}
      >
        <div
          className="relative h-[80px] sm:h-[96px] w-full"
          style={{
            transform: "rotateX(8deg) rotateY(-5deg)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Solid Brushed-Charcoal Back Easel Support Stand */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 -inset-y-0.5 rounded-[12px]"
            style={{
              background:
                "linear-gradient(165deg, #3A3837 0%, #161414 45%, #070606 100%)",
              transform: "translateZ(-10px) translateY(3px)",
              boxShadow: "0 20px 30px -10px rgba(10, 10, 10, 0.36)",
            }}
          />

          {/* Already-Flipped Rear Page Edge Silhouette behind top rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-1 top-0 h-full rounded-[10px] border border-[#D4CFC7]"
            style={{
              background:
                "linear-gradient(180deg, #E8E4DC 0%, #D9D4CB 100%)",
              transform: "translateZ(-5px) translateY(-2px) rotateX(6deg)",
            }}
          />

          {/* STATIONARY NEXT PAPER PAGE UNDERNEATH WITH THICK LAYERED STACK SHADOW */}
          <div
            data-testid="role-calendar-under"
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-between rounded-[10px] px-4 sm:px-6 pt-2.5"
            style={{
              background:
                "linear-gradient(180deg, #FDFCF9 0%, #F3F1EC 100%)",
              border: "1px solid #DED9D0",
              transform: "translateZ(0px)",
              boxShadow:
                "0 2px 0 #F6F4EF, 0 3px 0 #D8D4CB, 0 5px 0 #F2EFEA, 0 6px 0 #C8C3B8, 0 8px 0 #ECE9E2, 0 10px 0 #AAA498, 0 16px 26px rgba(10, 10, 10, 0.25)",
            }}
          >
            {/* Punched binding holes on underlying page too */}
            <div className="pointer-events-none absolute top-1.5 inset-x-4 sm:inset-x-5 flex items-center justify-between">
              {Array.from({ length: 10 }).map((_, idx) => (
                <span
                  key={idx}
                  className="h-2.5 w-2 rounded-full border border-[#BCB6AB] bg-[#2D2A29] shadow-inner"
                />
              ))}
            </div>

            <div className="flex w-full items-center justify-between gap-3">
              <span className="font-[family-name:var(--font-manrope)] text-lg sm:text-[1.45rem] font-bold tracking-[-0.03em] text-[#0A0A0A] truncate">
                {next.label}
              </span>
              <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-[#0A0A0A]/45 shrink-0 self-end mb-1">
                {next.index} / 05
              </span>
            </div>
          </div>

          {/* ACTUAL TURNING FRONT PAPER LEAF (FLIPS BACKWARDS OVER TOP RINGS) */}
          <div
            data-testid="role-calendar-leaf"
            data-flipping={isFlipping ? "true" : "false"}
            className="absolute inset-0"
            style={{
              transformOrigin: "50% 0%",
              transformStyle: "preserve-3d",
              transform: isFlipping
                ? "translateZ(3px) rotateX(174deg)"
                : "translateZ(3px) rotateX(0deg)",
              transition:
                snapReset || prefersReducedMotion
                  ? "none"
                  : `transform ${FLIP_MS}ms cubic-bezier(0.36, 0.04, 0.25, 1)`,
            }}
          >
            {/* FRONT PRINTED FACE OF TURNING SHEET */}
            <div
              className="absolute inset-0 flex items-center justify-between rounded-[10px] px-4 sm:px-6 pt-2.5"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                background:
                  "linear-gradient(180deg, #FDFCF9 0%, #F3F1EC 100%)",
                border: "1px solid #DDD8CE",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.95)",
              }}
            >
              {/* Punched Binding Slots along Top of Turning Page */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 inset-x-4 sm:inset-x-5 flex items-center justify-between"
              >
                {Array.from({ length: 10 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="h-2.5 w-2 rounded-full border border-[#BCB6AB] bg-[#2D2A29] shadow-inner"
                  />
                ))}
              </div>

              <div className="flex w-full items-center justify-between gap-3">
                <span
                  data-testid="role-switcher-label"
                  className="font-[family-name:var(--font-manrope)] text-lg sm:text-[1.45rem] font-bold tracking-[-0.03em] text-[#0A0A0A] truncate"
                >
                  {current.label}
                </span>
                <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-[#0A0A0A]/45 shrink-0 self-end mb-1">
                  {current.index} / 05
                </span>
              </div>

              {/* Dynamic Crease Shading while Rotating Backwards */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[10px] transition-opacity duration-500"
                style={{
                  opacity: isFlipping ? 0.55 : 0,
                  background:
                    "linear-gradient(180deg, rgba(10,10,10,0.06) 0%, rgba(10,10,10,0.34) 100%)",
                }}
              />
            </div>

            {/* BACK / UNDERSIDE PAPER FACE SEEN AFTER PASSING 90° */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[10px]"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateX(180deg)",
                background:
                  "linear-gradient(180deg, #E9E6DF 0%, #D9D5CC 100%)",
                border: "1px solid #C8C2B7",
                boxShadow: "inset 0 6px 16px rgba(10,10,10,0.16)",
              }}
            />
          </div>

          {/* FRONT SILVER METALLIC TWIN-LOOP WIRE RINGS OVER HINGE EDGE */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 inset-x-4 sm:inset-x-5 flex items-center justify-between"
            style={{ transform: "translateZ(8px)" }}
          >
            {Array.from({ length: 10 }).map((_, idx) => (
              <span
                key={idx}
                className="h-5 w-[7px] rounded-full border-[1.7px] border-[#C5C2BA] shadow-[0_2px_3px_rgba(0,0,0,0.28)]"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(255,255,255,0.65) 0%, rgba(155,150,142,0.35) 50%, rgba(65,62,58,0.4) 100%)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
