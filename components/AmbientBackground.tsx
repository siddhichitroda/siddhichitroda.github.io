interface AmbientBackgroundProps {
  variant: "hero" | "about" | "skills";
}

export function AmbientBackground({ variant }: AmbientBackgroundProps) {
  if (variant === "hero") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* Subtle connecting trace vector (top-right periphery) */}
        <svg
          className="ambient-pulse-line hidden sm:block absolute top-14 right-[8%] h-36 w-56 text-[#77836F]/30"
          viewBox="0 0 220 140"
          fill="none"
        >
          <path
            d="M12 118 L78 52 L156 52 L204 16"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="12" cy="118" r="2.5" fill="#77836F" fillOpacity="0.55" />
          <circle cx="78" cy="52" r="2.5" fill="#B77B61" fillOpacity="0.55" />
          <circle cx="204" cy="16" r="2" fill="#F5F3EC" fillOpacity="0.4" />
        </svg>

        {/* Outlined mini window wireframe drifting in upper-center background */}
        <div className="ambient-float-y-slow hidden lg:flex flex-col gap-1.5 absolute top-24 left-[49%] h-16 w-24 border border-[#343934]/60 bg-[#202320]/25 p-2">
          <div className="flex items-center gap-1">
            <span className="h-1 w-1 bg-[#B77B61]/55" />
            <span className="h-1 w-1 bg-[#77836F]/55" />
            <span className="h-1 w-1 bg-[#56634F]/55" />
          </div>
          <span className="h-px w-full bg-[#2E332E]/70" />
          <span className="h-1 w-10 bg-[#3A403A]/50" />
          <span className="h-1 w-14 bg-[#2E332E]/50" />
        </div>

        {/* Floating code symbols */}
        <span className="ambient-float-y absolute top-24 right-[6%] sm:right-[4%] font-mono text-xs tracking-[0.14em] text-[#77836F]/35">
          {"{ }"}
        </span>

        <span className="ambient-drift-xy hidden md:block absolute bottom-24 left-[5%] font-mono text-xs tracking-[0.14em] text-[#B77B61]/30">
          {"</>"}
        </span>

        {/* Slow-rotating architectural geometric ring */}
        <div className="ambient-slow-spin hidden md:flex items-center justify-center absolute -bottom-10 left-[40%] h-28 w-28 rounded-full border border-dashed border-[#343A34]/45">
          <span className="h-1.5 w-1.5 bg-[#77836F]/45 -translate-y-14" />
        </div>

        {/* Lower-right subtle connecting trace */}
        <svg
          className="ambient-pulse-line hidden md:block absolute bottom-14 right-[5%] h-24 w-44 text-[#B77B61]/25"
          viewBox="0 0 180 96"
          fill="none"
          style={{ animationDelay: "4s" }}
        >
          <path
            d="M8 76 L64 76 L98 34 L168 34"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="8" cy="76" r="2" fill="#B77B61" fillOpacity="0.55" />
          <circle cx="168" cy="34" r="2.5" fill="#77836F" fillOpacity="0.55" />
        </svg>
      </div>
    );
  }

  if (variant === "about") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* Subtle vertical coordinate line + drifting data nodes */}
        <div className="hidden md:block absolute top-16 right-[6%] h-40 w-px bg-[var(--border-hairline)] opacity-70" />
        <span className="ambient-float-y hidden md:block absolute top-24 right-[calc(6%-2.5px)] h-1.5 w-1.5 bg-[var(--accent-sage)] opacity-45" />
        <span
          className="ambient-float-y-slow hidden lg:block absolute bottom-20 left-[4%] font-mono text-[11px] tracking-[0.18em] text-[var(--ink-muted)] opacity-25"
        >
          {"[ 01 ]"}
        </span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Minimal technical background pattern for Skills */}
      <svg
        className="ambient-pulse-line hidden sm:block absolute top-12 right-[5%] h-28 w-40 text-[var(--accent-sage)] opacity-25 dark:opacity-20"
        viewBox="0 0 160 112"
        fill="none"
      >
        <path
          d="M16 92 L58 50 L114 50 L144 20"
          stroke="currentColor"
          strokeWidth="1"
        />
        <rect
          x="13"
          y="89"
          width="5"
          height="5"
          fill="var(--accent-terracotta)"
          fillOpacity="0.65"
        />
        <circle cx="144" cy="20" r="2.5" fill="currentColor" />
      </svg>

      <span className="ambient-drift-xy hidden lg:block absolute bottom-16 right-[7%] font-mono text-xs tracking-[0.16em] text-[var(--accent-terracotta)] opacity-25 dark:opacity-30">
        {"[ ]"}
      </span>
      <span className="ambient-float-y-slow hidden md:block absolute top-28 left-[3.5%] h-1.5 w-1.5 bg-[var(--accent-sage)] opacity-35" />
    </div>
  );
}
