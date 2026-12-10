"use client";

import { ParallaxLayer } from "./ParallaxLayer";

export type AmbientVariant =
  | "hero"
  | "about"
  | "experience"
  | "projects"
  | "skills"
  | "learning"
  | "contact";

interface AmbientBackgroundProps {
  variant: AmbientVariant;
}

/**
 * Coordinated architectural ambient layer across every section featuring soft radial atmospheric lighting,
 * delicate diagonal weaves / fine dot-grids matching Light (#E8E4E0/#F4F1EE) and Dark (#1A1818/#171515) themes,
 * orbital geometry, and restrained sidebar schematics with prefers-reduced-motion support.
 */
export function AmbientBackground({ variant }: AmbientBackgroundProps) {
  if (variant === "hero") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* Subtle fine studio grain & dot lattice */}
        <div
          className="absolute inset-0 opacity-40 dark:opacity-28"
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--border-strong) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
            maskImage:
              "radial-gradient(ellipse 90% 80% at 50% 45%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 80% at 50% 45%, #000 35%, transparent 100%)",
          }}
        />

        {/* Atmospheric dual warmth washes behind Hero silhouette & copy */}
        <div
          className="ambient-glow-breathe absolute -top-24 -left-16 h-[380px] w-[380px] sm:h-[520px] sm:w-[520px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(164, 85, 44, 0.14) 0%, rgba(196, 176, 176, 0.14) 50%, transparent 76%)",
          }}
        />
        <div
          className="ambient-glow-breathe absolute -bottom-24 right-[-6%] h-[360px] w-[360px] sm:h-[500px] sm:w-[500px] rounded-full blur-3xl"
          style={{
            animationDelay: "6s",
            background:
              "radial-gradient(circle, rgba(34, 48, 74, 0.12) 0%, rgba(122, 134, 112, 0.1) 48%, transparent 75%)",
          }}
        />

        {/* Slow architectural orbital ring */}
        <svg
          className="ambient-slow-spin hidden lg:block absolute top-14 left-[42%] h-[360px] w-[360px] text-[var(--border-strong)]/40"
          viewBox="0 0 360 360"
          fill="none"
        >
          <circle
            cx="180"
            cy="180"
            r="164"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="5 12"
          />
          <circle cx="180" cy="16" r="2.8" fill="var(--accent-terracotta)" />
          <circle cx="344" cy="180" r="2.5" fill="var(--accent-sage)" />
        </svg>

        {/* Left outer gutter technical rail */}
        <ParallaxLayer
          offset={24}
          className="hidden min-[1300px]:block absolute top-28 left-4 h-[340px] w-24"
        >
          <div className="relative h-full w-full">
            <svg
              className="ambient-pulse-line h-full w-full text-[var(--accent-rose)]"
              viewBox="0 0 96 340"
              fill="none"
            >
              <line
                x1="28"
                y1="8"
                x2="28"
                y2="332"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 5"
              />
              <path
                d="M 28 52 L 68 52 L 68 124 L 28 124"
                stroke="var(--accent-terracotta)"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <rect
                x="44"
                y="168"
                width="38"
                height="28"
                rx="3"
                stroke="currentColor"
                strokeWidth="1"
                fill="var(--surface-paper)"
                fillOpacity="0.82"
              />
              <line
                x1="50"
                y1="178"
                x2="74"
                y2="178"
                stroke="var(--accent-terracotta)"
                strokeOpacity="0.6"
                strokeWidth="1"
              />
              <line x1="50" y1="185" x2="68" y2="185" stroke="currentColor" strokeWidth="1" />
              <circle cx="28" cy="52" r="3" fill="var(--accent-terracotta)" />
              <circle cx="28" cy="124" r="3" fill="var(--accent-sage)" />
              <circle cx="28" cy="228" r="3" fill="currentColor" />
            </svg>
            <span
              className="ambient-particle absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-[var(--accent-terracotta)]"
              style={{
                offsetPath: "path('M 28 8 L 28 332')",
              }}
            />
          </div>
        </ParallaxLayer>

        {/* Right outer gutter node schematic (clear of pull-cord at right-5) */}
        <ParallaxLayer
          offset={-20}
          className="hidden min-[1340px]:block absolute bottom-20 left-[46%] h-[160px] w-24 opacity-45"
        >
          <svg className="ambient-pulse-line h-full w-full text-[var(--ink-muted)]" viewBox="0 0 96 160" fill="none">
            <path d="M 12 130 L 48 92 L 48 34 L 84 18" stroke="var(--border-strong)" strokeWidth="1" />
            <circle cx="48" cy="92" r="2.8" fill="var(--accent-sage)" />
            <circle cx="48" cy="34" r="2.8" fill="var(--accent-terracotta)" />
          </svg>
        </ParallaxLayer>
      </div>
    );
  }

  if (variant === "about") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div
          className="ambient-glow-breathe hidden md:block absolute -top-16 right-[10%] h-72 w-72 rounded-full blur-3xl opacity-55"
          style={{
            background:
              "radial-gradient(circle, rgba(196, 176, 176, 0.22) 0%, transparent 72%)",
          }}
        />
        <div
          className="ambient-glow-breathe hidden md:block absolute -bottom-20 left-[8%] h-72 w-72 rounded-full blur-3xl opacity-45"
          style={{
            animationDelay: "5s",
            background:
              "radial-gradient(circle, rgba(122, 134, 112, 0.16) 0%, transparent 72%)",
          }}
        />

        <ParallaxLayer
          offset={22}
          className="hidden min-[1300px]:block absolute top-14 left-4 h-[260px] w-24 text-[var(--accent-olive)] opacity-50"
        >
          <div className="relative h-full w-full">
            <svg className="h-full w-full" viewBox="0 0 96 260" fill="none">
              <line
                x1="28"
                y1="6"
                x2="28"
                y2="254"
                stroke="var(--border-strong)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <path d="M 28 60 L 68 60 L 68 124" stroke="currentColor" strokeWidth="1" />
              <rect x="52" y="124" width="32" height="22" stroke="var(--accent-terracotta)" strokeWidth="1" />
              <circle cx="28" cy="60" r="3" fill="var(--accent-terracotta)" />
              <circle cx="28" cy="184" r="3" fill="currentColor" />
            </svg>
            <span className="ambient-float-y absolute top-[178px] left-[25px] h-1.5 w-1.5 rounded-full bg-[var(--accent-sage)]" />
          </div>
        </ParallaxLayer>

        <ParallaxLayer
          offset={-24}
          className="hidden min-[1300px]:block absolute bottom-12 right-4 h-[230px] w-24 text-[var(--accent-olive)] opacity-50"
        >
          <svg className="ambient-pulse-line h-full w-full" viewBox="0 0 96 230" fill="none">
            <line
              x1="68"
              y1="6"
              x2="68"
              y2="224"
              stroke="var(--border-strong)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <rect x="12" y="34" width="44" height="54" stroke="currentColor" strokeWidth="1" />
            <line x1="18" y1="46" x2="48" y2="46" stroke="var(--accent-terracotta)" strokeWidth="1.2" />
            <line x1="18" y1="56" x2="44" y2="56" stroke="currentColor" strokeWidth="1" />
            <circle cx="68" cy="60" r="3" fill="currentColor" />
            <circle cx="28" cy="158" r="3" fill="var(--accent-terracotta)" />
          </svg>
        </ParallaxLayer>
      </div>
    );
  }

  if (variant === "experience") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* Reference-inspired diagonal texture pattern on Light Story / delicate radial dot field on Dark Story */}
        <div
          className="absolute inset-0 dark:hidden opacity-75"
          style={{
            backgroundImage:
              "repeating-linear-gradient(42deg, rgba(26, 24, 24, 0.025) 0 1px, transparent 1px 12px)",
          }}
        />
        <div
          className="absolute inset-0 hidden dark:block opacity-75"
          style={{
            backgroundImage:
              "radial-gradient(rgba(232, 228, 224, 0.06) 1px, transparent 1.4px)",
            backgroundSize: "1.6rem 1.6rem",
          }}
        />

        {/* Dual Corner Ambient Lighting (Warm Clay Top-Left & Slate Mist Bottom-Right) */}
        <div
          className="ambient-glow-breathe absolute -top-24 -left-24 h-[440px] w-[440px] rounded-full blur-3xl opacity-55 dark:opacity-35"
          style={{
            background:
              "radial-gradient(circle, rgba(164, 85, 44, 0.22) 0%, transparent 72%)",
          }}
        />
        <div
          className="ambient-glow-breathe absolute -bottom-24 -right-24 h-[440px] w-[440px] rounded-full blur-3xl opacity-55 dark:opacity-35"
          style={{
            animationDelay: "5s",
            background:
              "radial-gradient(circle, rgba(34, 48, 74, 0.18) 0%, transparent 72%)",
          }}
        />

        <ParallaxLayer
          offset={24}
          className="hidden min-[1300px]:block absolute top-14 left-4 h-[250px] w-24 text-[var(--accent-olive)] opacity-50"
        >
          <div className="relative h-full w-full">
            <svg className="h-full w-full" viewBox="0 0 96 250" fill="none">
              <line x1="28" y1="10" x2="28" y2="240" stroke="var(--border-strong)" strokeWidth="1.2" />
              <path
                d="M 28 54 C 58 54, 64 88, 64 114 C 64 146, 58 176, 28 176"
                stroke="var(--accent-terracotta)"
                strokeWidth="1.2"
              />
              <circle cx="28" cy="54" r="3.5" fill="currentColor" />
              <circle cx="64" cy="114" r="3.5" fill="var(--accent-terracotta)" />
              <circle cx="28" cy="176" r="3.5" fill="currentColor" />
            </svg>
            <span
              className="ambient-particle absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-[var(--accent-terracotta)]"
              style={{
                animationDuration: "10s",
                offsetPath:
                  "path('M 28 54 C 58 54, 64 88, 64 114 C 64 146, 58 176, 28 176')",
              }}
            />
          </div>
        </ParallaxLayer>
      </div>
    );
  }

  if (variant === "projects") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div
          className="ambient-glow-breathe hidden md:block absolute top-24 left-[6%] h-80 w-80 rounded-full blur-3xl opacity-45"
          style={{
            background:
              "radial-gradient(circle, rgba(34, 48, 74, 0.14) 0%, transparent 72%)",
          }}
        />
        <div
          className="ambient-glow-breathe hidden md:block absolute bottom-16 right-[8%] h-80 w-80 rounded-full blur-3xl opacity-45"
          style={{
            animationDelay: "6s",
            background:
              "radial-gradient(circle, rgba(74, 53, 64, 0.14) 0%, transparent 72%)",
          }}
        />

        <ParallaxLayer
          offset={32}
          className="hidden min-[1300px]:block absolute top-28 left-4 h-[420px] w-24 text-[var(--accent-olive)] opacity-50"
        >
          <div className="relative h-full w-full">
            <svg className="h-full w-full" viewBox="0 0 96 420" fill="none">
              <line x1="28" y1="8" x2="28" y2="412" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="4 5" />
              <rect x="42" y="34" width="42" height="26" stroke="currentColor" strokeWidth="1" />
              <line x1="48" y1="47" x2="76" y2="47" stroke="var(--accent-terracotta)" strokeWidth="1.2" />
              <path d="M 28 130 L 66 156 L 66 216 L 28 242" stroke="var(--accent-terracotta)" strokeWidth="1.1" />
              <circle cx="28" cy="130" r="3" fill="currentColor" />
              <circle cx="66" cy="186" r="4" stroke="var(--accent-terracotta)" strokeWidth="1.2" fill="var(--surface-page)" />
              <circle cx="28" cy="242" r="3" fill="currentColor" />
            </svg>
            <span
              className="ambient-particle absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-[var(--accent-terracotta)]"
              style={{
                animationDuration: "11s",
                offsetPath: "path('M 28 130 L 66 156 L 66 216 L 28 242')",
              }}
            />
          </div>
        </ParallaxLayer>

        <ParallaxLayer
          offset={-28}
          className="hidden min-[1300px]:block absolute bottom-32 right-4 h-[380px] w-24 text-[var(--accent-olive)] opacity-50"
        >
          <svg className="ambient-pulse-line h-full w-full" viewBox="0 0 96 380" fill="none">
            <line x1="68" y1="8" x2="68" y2="372" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="4 5" />
            <rect x="16" y="48" width="38" height="22" stroke="currentColor" strokeWidth="1" />
            <rect x="16" y="84" width="38" height="22" stroke="var(--accent-terracotta)" strokeWidth="1" />
            <rect x="16" y="120" width="38" height="22" stroke="currentColor" strokeWidth="1" />
            <path d="M 68 210 L 24 246 L 68 282 L 24 318" stroke="var(--accent-terracotta)" strokeWidth="1" />
          </svg>
        </ParallaxLayer>
      </div>
    );
  }

  if (variant === "skills") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div
          className="ambient-glow-breathe hidden md:block absolute -bottom-16 left-[8%] h-72 w-72 rounded-full blur-3xl opacity-45"
          style={{
            animationDelay: "4s",
            background:
              "radial-gradient(circle, rgba(164, 85, 44, 0.14) 0%, transparent 72%)",
          }}
        />
        <div
          className="ambient-glow-breathe hidden md:block absolute top-14 right-[6%] h-72 w-72 rounded-full blur-3xl opacity-40"
          style={{
            background:
              "radial-gradient(circle, rgba(196, 176, 176, 0.18) 0%, transparent 72%)",
          }}
        />

        <ParallaxLayer
          offset={24}
          className="hidden min-[1300px]:block absolute bottom-16 left-4 h-[230px] w-24 text-[var(--accent-olive)] opacity-50"
        >
          <svg className="h-full w-full" viewBox="0 0 96 230" fill="none">
            <line x1="28" y1="8" x2="28" y2="222" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="4 4" />
            <rect x="42" y="34" width="42" height="58" stroke="currentColor" strokeWidth="1" />
            <line x1="42" y1="50" x2="84" y2="50" stroke="currentColor" strokeWidth="1" />
            <line x1="48" y1="62" x2="76" y2="62" stroke="var(--accent-terracotta)" strokeWidth="1.1" />
            <circle cx="28" cy="148" r="3" fill="currentColor" />
          </svg>
        </ParallaxLayer>

        <span className="ambient-drift-xy hidden lg:block absolute bottom-16 right-[7%] font-mono text-xs tracking-[0.16em] text-[var(--ink-muted)] opacity-40">
          {"[ STACK // MATRIX ]"}
        </span>
      </div>
    );
  }

  if (variant === "learning") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div
          className="ambient-glow-breathe hidden md:block absolute top-10 left-[12%] h-64 w-64 rounded-full blur-3xl opacity-40"
          style={{
            background:
              "radial-gradient(circle, rgba(122, 134, 112, 0.16) 0%, transparent 72%)",
          }}
        />
        <ParallaxLayer
          offset={-22}
          className="hidden min-[1300px]:block absolute top-14 right-4 h-[220px] w-24 text-[var(--accent-olive)] opacity-50"
        >
          <svg className="ambient-pulse-line h-full w-full" viewBox="0 0 96 220" fill="none">
            <rect x="34" y="20" width="28" height="28" stroke="currentColor" strokeWidth="1" />
            <line x1="48" y1="48" x2="48" y2="86" stroke="var(--accent-terracotta)" strokeWidth="1.1" />
            <rect x="34" y="86" width="28" height="28" stroke="var(--accent-terracotta)" strokeWidth="1" />
            <line x1="48" y1="114" x2="48" y2="152" stroke="currentColor" strokeWidth="1.1" />
            <rect x="34" y="152" width="28" height="28" stroke="currentColor" strokeWidth="1" />
          </svg>
        </ParallaxLayer>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div
        className="ambient-glow-breathe hidden md:block absolute bottom-10 left-[12%] h-72 w-72 rounded-full blur-3xl opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(164, 85, 44, 0.14) 0%, transparent 72%)",
        }}
      />
      <ParallaxLayer
        offset={-16}
        className="hidden min-[1300px]:block absolute top-16 right-6 h-32 w-24 text-[var(--accent-olive)] opacity-45"
      >
        <svg className="ambient-pulse-line h-full w-full" viewBox="0 0 96 128" fill="none">
          <path d="M 16 96 L 52 60 L 80 60" stroke="currentColor" strokeWidth="1" />
          <circle cx="16" cy="96" r="3" fill="var(--accent-terracotta)" />
          <circle cx="80" cy="60" r="3" fill="currentColor" />
        </svg>
      </ParallaxLayer>
    </div>
  );
}
