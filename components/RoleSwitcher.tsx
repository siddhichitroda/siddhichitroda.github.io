"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const ROLE_ITEMS = [
  { index: "01", label: "WEB DEVELOPER" },
  { index: "02", label: "FRONTEND DEVELOPER" },
  { index: "03", label: "AI APPLICATION BUILDER" },
  { index: "04", label: "UI/UX EXPLORER" },
  { index: "05", label: "CREATIVE TECHNOLOGIST" },
] as const;

/**
 * Compact rectangular 3D flip-calendar ticker displaying Siddhi's technical interests one role at a time.
 */
export function RoleSwitcher() {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    const onVisibility = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !isTabVisible) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLE_ITEMS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isTabVisible]);

  const currentRole = ROLE_ITEMS[roleIndex];

  return (
    <div
      data-testid="role-switcher"
      aria-label="Current areas of technical interest"
      className="relative mt-4 mb-5 w-full max-w-[440px] sm:max-w-[490px]"
    >
      {/* Stacked Paper Edge Depth Plates Behind Rectangular Card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 -bottom-2 h-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-recessed)]/85 shadow-sm"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1 -bottom-1 h-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-muted)]/95"
      />

      {/* Main Rectangular Flip-Calendar Frame */}
      <div
        className="relative z-10 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface-paper)] shadow-[0_12px_28px_-14px_rgba(24,59,58,0.22)] dark:shadow-[0_14px_30px_-14px_rgba(0,0,0,0.55)]"
        style={{ perspective: "900px" }}
      >
        {/* Top Brass Architectural Ring Bindings */}
        <div
          aria-hidden="true"
          className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--surface-recessed)]/65 px-4 py-1.5"
        >
          <div className="flex items-center gap-3 sm:gap-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <span
                key={idx}
                className="h-2.5 w-1.5 rounded-full border border-[#8E6518]/60 bg-[#D5A64D]/75 shadow-2xs"
              />
            ))}
          </div>
          <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
            Focus Area
          </span>
        </div>

        {/* Clipped Single-Role 3D Viewport */}
        <div className="relative flex h-[64px] sm:h-[72px] items-center justify-between px-4 sm:px-5 overflow-hidden">
          {prefersReducedMotion ? (
            <div className="flex w-full items-center justify-between gap-3">
              <span
                data-testid="role-switcher-label"
                className="font-[family-name:var(--font-manrope)] text-lg sm:text-xl font-bold tracking-[0.04em] text-[var(--ink-primary)]"
              >
                {ROLE_ITEMS[0].label}
              </span>
              <span className="font-mono text-xs font-semibold text-[var(--accent-coral-ink)] shrink-0">
                01 / 05
              </span>
            </div>
          ) : (
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={currentRole.index}
                initial={{
                  y: "70%",
                  rotateX: -62,
                  opacity: 0,
                  transformOrigin: "center top",
                }}
                animate={{
                  y: "0%",
                  rotateX: 0,
                  opacity: 1,
                  transformOrigin: "center top",
                }}
                exit={{
                  y: "-78%",
                  rotateX: 68,
                  opacity: 0,
                  transformOrigin: "center top",
                }}
                transition={{
                  duration: 0.62,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex w-full items-center justify-between gap-3 will-change-transform"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent-coral)]"
                    aria-hidden="true"
                  />
                  <span
                    data-testid="role-switcher-label"
                    className="font-[family-name:var(--font-manrope)] text-base sm:text-xl font-bold tracking-[0.05em] text-[var(--ink-primary)] truncate"
                  >
                    {currentRole.label}
                  </span>
                </div>

                <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--accent-coral-ink)] shrink-0">
                  {currentRole.index} / 05
                </span>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
