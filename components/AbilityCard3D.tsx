"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { RotateCw, Sparkles } from "lucide-react";
import { type MouseEvent, useState } from "react";
import { DOMAIN_DOORS, portfolioData } from "@/data/portfolio";

/**
 * Interactive 3D tilt & flip Ability Card summarizing Siddhi's real background and stack without fake ratings.
 */
export function AbilityCard3D() {
  const prefersReducedMotion = useReducedMotion();
  const { person, education, learningJourney } = portfolioData;
  const [isFlipped, setIsFlipped] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springX = useSpring(rotateX, { stiffness: 210, damping: 22 });
  const springY = useSpring(rotateY, { stiffness: 210, damping: 22 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * 12);
    rotateY.set(px * 14);
  };

  const handleMouseLeave = () => {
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
    <div className="w-full max-w-[420px] mx-auto lg:mx-0">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onDoubleClick={() => setIsFlipped((prev) => !prev)}
        style={{ perspective: "1200px" }}
        className="relative w-full"
      >
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  rotateX: springX,
                  rotateY: springY,
                  transformStyle: "preserve-3d",
                }
          }
          className="relative w-full"
        >
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative w-full min-h-[430px]"
          >
            {/* FRONT FACE */}
            <div
              data-testid="ability-card-front"
              className="absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-[#D5A64D]/70 bg-[#183B3A] p-6 text-[#F1E7D8] shadow-[0_28px_56px_-24px_rgba(24,59,58,0.5)]"
              style={{ backfaceVisibility: "hidden" }}
            >
              {/* Header Bar */}
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#2D5E5C] pb-3.5">
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#D5A64D]">
                    ABILITY CARD // DEV PASS
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#D5A64D]/50 bg-[#112A29] px-2.5 py-0.5 font-mono text-[10px] text-[#F1E7D8]">
                    <Sparkles className="h-3 w-3 text-[#D5A64D]" aria-hidden="true" />
                    <span>Class of {education.year}</span>
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-[-0.02em] text-[#FAF4EA]">
                    {person.name}
                  </h3>
                  <p className="mt-1 text-xs font-mono uppercase tracking-[0.1em] text-[#9AA985]">
                    {education.degree}
                  </p>
                </div>

                {/* Four Architectural Domain Ribbons */}
                <div className="mt-5 grid grid-cols-2 gap-2">
                  {DOMAIN_DOORS.map((door) => (
                    <div
                      key={door.id}
                      className="flex items-center gap-2 rounded-lg border border-[#2C5856] bg-[#112A29]/90 px-3 py-2"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: door.accentHex }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[11px] font-medium text-[#F1E7D8]">
                        {door.title}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Verified Technologies Strip */}
                <div className="mt-5">
                  <span className="block font-mono text-[9px] tracking-[0.14em] uppercase text-[#D9A59B] mb-2">
                    CORE TOOLKIT
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {coreHighlights.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-[#2C5856] bg-[#1D4745] px-2 py-0.5 font-mono text-[10px] text-[#F1E7D8]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#2D5E5C] flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] text-[#9AA985]">
                  Tilt on hover · Flip to inspect
                </span>
                <button
                  type="button"
                  onClick={() => setIsFlipped(true)}
                  data-testid="ability-card-flip-to-back"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D5A64D] bg-[#112A29] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#D5A64D] hover:bg-[#D5A64D] hover:text-[#112A29] transition-colors cursor-pointer"
                >
                  <RotateCw className="h-3 w-3" aria-hidden="true" />
                  <span>Flip Card</span>
                </button>
              </div>
            </div>

            {/* BACK FACE */}
            <div
              data-testid="ability-card-back"
              className="absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-[#CC735B] bg-[#FAF4EA] dark:bg-[#172B2A] p-6 text-[var(--ink-primary)] shadow-[0_28px_56px_-24px_rgba(24,59,58,0.45)]"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3.5">
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--accent-coral-ink)]">
                    EXPERIENCE &amp; EXPLORATION
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-[var(--accent-olive)]">
                    {education.result} B.Sc. IT
                  </span>
                </div>

                <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-page)] p-3.5">
                  <span className="block font-mono text-[9px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                    INTERNSHIP
                  </span>
                  <p className="mt-1 font-[family-name:var(--font-manrope)] text-sm font-bold">
                    Website Developer Intern — Creo Elements LLP
                  </p>
                  <p className="font-mono text-[10px] text-[var(--accent-coral-ink)]">
                    July 2025 – September 2025
                  </p>
                </div>

                <div className="mt-4">
                  <span className="block font-mono text-[9px] tracking-[0.14em] uppercase text-[var(--ink-muted)] mb-2">
                    CURRENTLY LEARNING &amp; EXPLORING
                  </span>
                  <ul className="space-y-2">
                    {learningJourney.interests.map((item) => (
                      <li
                        key={item.index}
                        className="flex items-start gap-2 text-xs text-[var(--ink-secondary)]"
                      >
                        <span className="font-mono text-[10px] font-semibold text-[var(--accent-coral-ink)]">
                          {item.index}
                        </span>
                        <span>{item.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                  {person.location}
                </span>
                <button
                  type="button"
                  onClick={() => setIsFlipped(false)}
                  data-testid="ability-card-flip-to-front"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-page)] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-primary)] hover:border-[var(--accent-coral)] transition-colors cursor-pointer"
                >
                  <RotateCw className="h-3 w-3" aria-hidden="true" />
                  <span>Flip Back</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
