"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { RotateCw, Sparkles, X } from "lucide-react";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { DOMAIN_DOORS, portfolioData } from "@/data/portfolio";

/**
 * Interactive 3D Collector Ability Card featuring pointer hover tilt,
 * horizontal/vertical drag-to-rotate physics, and click/double-click flip
 * displaying Siddhi's real background, skills, and domain doors without fake ratings.
 */
export function AbilityCard3D() {
  const prefersReducedMotion = useReducedMotion();
  const { person, education, learningJourney } = portfolioData;
  const [isFlipped, setIsFlipped] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const dragOffsetY = useMotionValue(0);
  const dragOffsetX = useMotionValue(0);

  const springTiltX = useSpring(rotateX, { stiffness: 190, damping: 22 });
  const springTiltY = useSpring(rotateY, { stiffness: 190, damping: 22 });
  const springDragX = useSpring(dragOffsetX, { stiffness: 160, damping: 20 });
  const springDragY = useSpring(dragOffsetY, { stiffness: 160, damping: 20 });

  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    moved: false,
  });

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement)?.closest("button")) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events
    }
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;

    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      if (Math.hypot(dx, dy) > 5) {
        dragRef.current.moved = true;
      }
      dragOffsetY.set(Math.max(-38, Math.min(38, dx * 0.28)));
      dragOffsetX.set(Math.max(-24, Math.min(24, -dy * 0.22)));
      return;
    }

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * 13);
    rotateY.set(px * 15);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore synthetic events
    }
    const wasTap = !dragRef.current.moved && !(e.target as HTMLElement)?.closest("button");
    dragRef.current.active = false;
    dragOffsetX.set(0);
    dragOffsetY.set(0);

    if (wasTap) {
      setIsFlipped((prev) => !prev);
    }
  };

  const handlePointerLeave = () => {
    dragRef.current.active = false;
    dragOffsetX.set(0);
    dragOffsetY.set(0);
    rotateX.set(0);
    rotateY.set(0);
  };

  const coreHighlights = [
    "Python",
    "Java",
    "PHP",
    "JavaScript",
    "React",
    "Next.js",
    "FastAPI",
    "MySQL",
  ];

  return (
    <div className="w-full max-w-[420px] mx-auto lg:mx-0 select-none">
      <div
        data-testid="ability-card-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerLeave}
        onPointerLeave={handlePointerLeave}
        onDoubleClick={() => setIsFlipped((prev) => !prev)}
        style={{ perspective: "1250px" }}
        className="relative w-full touch-pan-y cursor-grab active:cursor-grabbing"
      >
        {/* Outer Pointer Hover Tilt Layer */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  rotateX: springTiltX,
                  rotateY: springTiltY,
                  transformStyle: "preserve-3d",
                }
          }
          className="relative w-full"
        >
          {/* Middle Drag Rotation Layer */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX: springDragX,
                    rotateY: springDragY,
                    transformStyle: "preserve-3d",
                  }
            }
          >
            {/* Inner Double-Sided Flip Layer */}
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative w-full min-h-[450px]"
            >
              {/* FRONT FACE — Obsidian Charcoal & Champagne Rose-Gold Filigree */}
              <div
                data-testid="ability-card-front"
                className="absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-[#C4B0B0]/70 bg-[#1A1818] p-6 text-[#E8E4E0] shadow-[0_32px_64px_-22px_rgba(26,24,24,0.65)]"
                style={{
                  backfaceVisibility: "hidden",
                  backgroundImage:
                    "radial-gradient(circle at 20% 15%, rgba(196,176,176,0.14), transparent 55%), linear-gradient(145deg, #252121 0%, #1A1818 55%, #121010 100%)",
                }}
              >
                {/* Decorative Double Filigree Inner Hairline Border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C4B0B0]/25"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 border-b border-[#C4B0B0]/20 pb-3.5">
                    <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#C4B0B0]">
                      ABILITY CARD // DEV PASS
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#C4B0B0]/40 bg-[#252121] px-2.5 py-0.5 font-mono text-[10px] text-[#E8E4E0]">
                      <Sparkles className="h-3 w-3 text-[#C4B0B0]" aria-hidden="true" />
                      <span>Class of {education.year}</span>
                    </span>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-[-0.02em] text-[#F0ECE9]">
                      {person.name}
                    </h3>
                    <p className="mt-1 text-xs font-mono uppercase tracking-[0.1em] text-[#C4B0B0]">
                      {education.degree}
                    </p>
                  </div>

                  {/* Four Architectural Domain Ribbons */}
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {DOMAIN_DOORS.map((door) => (
                      <div
                        key={door.id}
                        className="flex items-center gap-2 rounded-lg border border-[#C4B0B0]/18 bg-[#252121]/90 px-3 py-2"
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: door.accentHex }}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[11px] font-medium text-[#E8E4E0]">
                          {door.title}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Verified Technologies Strip */}
                  <div className="mt-5">
                    <span className="block font-mono text-[9px] tracking-[0.14em] uppercase text-[#C4B0B0] mb-2">
                      CORE TOOLKIT
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {coreHighlights.map((t) => (
                        <span
                          key={t}
                          className="rounded border border-[#C4B0B0]/20 bg-[#2A2525] px-2 py-0.5 font-mono text-[10px] text-[#E8E4E0]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative z-10 pt-4 border-t border-[#C4B0B0]/20 flex items-center justify-between gap-2">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#9E9090]">
                    Tilt · Drag · Tap to Flip
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsFlipped(true)}
                    data-testid="ability-card-flip-to-back"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C4B0B0]/55 bg-[#252121] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#E8E4E0] hover:bg-[#E8E4E0] hover:text-[#1A1818] transition-colors cursor-pointer"
                  >
                    <RotateCw className="h-3 w-3" aria-hidden="true" />
                    <span>Flip Card</span>
                  </button>
                </div>
              </div>

              {/* BACK FACE — Astrolabe Watermark + Real Internship & Learning */}
              <div
                data-testid="ability-card-back"
                className="absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-[#C4B0B0]/70 bg-[#221F1F] p-6 text-[#E8E4E0] shadow-[0_32px_64px_-22px_rgba(26,24,24,0.65)]"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  backgroundImage:
                    "radial-gradient(circle at 50% 45%, rgba(196,176,176,0.09), transparent 64%), linear-gradient(145deg, #282323 0%, #1A1818 100%)",
                }}
              >
                {/* Decorative Compass Ring Watermark */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 200"
                  className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 text-[#C4B0B0]/12"
                  fill="none"
                >
                  <circle cx="100" cy="100" r="84" stroke="currentColor" strokeWidth="1" />
                  <circle
                    cx="100"
                    cy="100"
                    r="62"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M100 10 L108 88 L190 100 L108 112 L100 190 L92 112 L10 100 L92 88 Z"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </svg>

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 border-b border-[#C4B0B0]/20 pb-3.5">
                    <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#D9C6C6]">
                      EXPERIENCE &amp; EXPLORATION
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[#A6B29C]">
                      {education.result} B.Sc. IT
                    </span>
                  </div>

                  <div className="mt-4 rounded-xl border border-[#C4B0B0]/20 bg-[#1A1818]/80 p-3.5">
                    <span className="block font-mono text-[9px] tracking-[0.14em] uppercase text-[#9E9090]">
                      INTERNSHIP
                    </span>
                    <p className="mt-1 font-[family-name:var(--font-manrope)] text-sm font-bold text-[#F0ECE9]">
                      Website Developer Intern — Creo Elements LLP
                    </p>
                    <p className="font-mono text-[10px] text-[#C4B0B0]">
                      July 2025 – September 2025
                    </p>
                  </div>

                  <div className="mt-4">
                    <span className="block font-mono text-[9px] tracking-[0.14em] uppercase text-[#9E9090] mb-2">
                      CURRENTLY LEARNING &amp; EXPLORING
                    </span>
                    <ul className="space-y-2">
                      {learningJourney.interests.map((item) => (
                        <li
                          key={item.index}
                          className="flex items-start gap-2 text-xs text-[#E8E4E0]/90"
                        >
                          <span className="font-mono text-[10px] font-semibold text-[#C4B0B0]">
                            {item.index}
                          </span>
                          <span>{item.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="relative z-10 pt-4 border-t border-[#C4B0B0]/20 flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] text-[#9E9090]">
                    {person.location}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsFlipped(false)}
                    data-testid="ability-card-flip-to-front"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C4B0B0]/55 bg-[#252121] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#E8E4E0] hover:bg-[#E8E4E0] hover:text-[#1A1818] transition-colors cursor-pointer"
                  >
                    <RotateCw className="h-3 w-3" aria-hidden="true" />
                    <span>Flip Back</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

interface AbilityCardModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Full-screen interactive showcase modal opened from Hero's "My Ability Card" trigger.
 */
export function AbilityCardModal({ open, onClose }: AbilityCardModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Siddhi Chitroda Interactive Ability Card"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#090808]/88 p-5 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-[440px] flex-col items-center gap-4"
          >
            <div className="flex w-full items-center justify-between text-[#E8E4E0]">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C4B0B0]">
                SIDDHI CHITRODA · ABILITY PASS
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close ability card modal"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#C4B0B0]/35 bg-[#1A1818] px-3.5 text-xs font-medium text-[#E8E4E0] hover:border-[#E8E4E0] cursor-pointer transition-colors"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <AbilityCard3D />

            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#9E9090] text-center">
              Hover to tilt · Drag to inspect · Click or tap to flip
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
