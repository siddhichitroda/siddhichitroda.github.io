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

export function AmbientBackground({ variant }: AmbientBackgroundProps) {
  if (variant === "hero") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* Subtle technical dotted pattern over architectural grid */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(199, 203, 194, 0.2) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage:
              "radial-gradient(ellipse 85% 75% at 50% 45%, #000 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 75% at 50% 45%, #000 40%, transparent 100%)",
          }}
        />

        {/* Soft blurred radial glows in muted sage and terracotta */}
        <div
          className="ambient-glow-breathe absolute -top-28 -left-20 h-[380px] w-[380px] sm:h-[520px] sm:w-[520px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(119, 131, 111, 0.26) 0%, rgba(86, 99, 79, 0.09) 48%, transparent 74%)",
          }}
        />
        <div
          className="ambient-glow-breathe absolute -bottom-24 right-[-6%] h-[340px] w-[340px] sm:h-[480px] sm:w-[480px] rounded-full blur-3xl"
          style={{
            animationDelay: "6s",
            background:
              "radial-gradient(circle, rgba(183, 123, 97, 0.22) 0%, rgba(183, 123, 97, 0.07) 48%, transparent 74%)",
          }}
        />

        {/* Thin orbital circles with slow rotation */}
        <div className="ambient-slow-spin hidden md:flex items-center justify-center absolute top-8 right-[14%] lg:right-[18%] h-[380px] w-[380px] lg:h-[460px] lg:w-[460px] rounded-full border border-[#3E473D]/60">
          <span
            className="h-2 w-2 rounded-full bg-[#8A9682] -translate-y-[190px] lg:-translate-y-[230px]"
            style={{ boxShadow: "0 0 12px rgba(138, 150, 130, 0.65)" }}
          />
        </div>

        <div className="ambient-slow-spin-reverse hidden lg:flex items-center justify-center absolute -bottom-16 left-[34%] h-56 w-56 rounded-full border border-dashed border-[#5C493F]/65">
          <span
            className="h-2 w-2 rounded-full bg-[#C78A70] translate-y-28"
            style={{ boxShadow: "0 0 10px rgba(199, 138, 112, 0.6)" }}
          />
        </div>

        {/* Left outer gutter vertical pipeline & data flow diagram */}
        <div className="hidden min-[1300px]:block absolute top-28 left-4 h-[340px] w-24">
          <svg
            className="ambient-pulse-line h-full w-full text-[#77836F]/55"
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
            <path d="M 28 52 L 68 52 L 68 124 L 28 124" stroke="#C78A70" strokeOpacity="0.65" strokeWidth="1" />
            <rect x="44" y="168" width="38" height="28" stroke="currentColor" strokeWidth="1" fill="#1D211D" fillOpacity="0.65" />
            <line x1="50" y1="178" x2="74" y2="178" stroke="#C78A70" strokeOpacity="0.7" strokeWidth="1" />
            <line x1="50" y1="185" x2="68" y2="185" stroke="currentColor" strokeWidth="1" />
            <path d="M 28 228 L 76 228 L 76 286 L 28 286" stroke="currentColor" strokeWidth="1" />
            <circle cx="28" cy="52" r="3" fill="#C78A70" />
            <circle cx="28" cy="124" r="3" fill="#8A9682" />
            <circle cx="28" cy="228" r="3" fill="#8A9682" />
            <circle cx="28" cy="286" r="3" fill="#F5F3EC" fillOpacity="0.75" />
          </svg>
          <span
            className="ambient-particle absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#C78A70]"
            style={{
              offsetPath: "path('M 28 8 L 28 332')",
              boxShadow: "0 0 8px rgba(199, 138, 112, 0.85)",
            }}
          />
        </div>

        {/* Right outer gutter browser wireframe + node topology */}
        <div className="hidden min-[1300px]:block absolute top-24 right-4 h-[350px] w-28">
          <svg
            className="ambient-pulse-line h-full w-full text-[#8A9682]/55"
            viewBox="0 0 112 350"
            fill="none"
            style={{ animationDelay: "3s" }}
          >
            <line
              x1="84"
              y1="10"
              x2="84"
              y2="340"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 5"
            />
            {/* Browser window wireframe */}
            <rect
              x="10"
              y="26"
              width="66"
              height="48"
              rx="2"
              stroke="currentColor"
              strokeWidth="1"
              fill="#1D211D"
              fillOpacity="0.75"
            />
            <line x1="10" y1="38" x2="76" y2="38" stroke="currentColor" strokeWidth="1" />
            <circle cx="17" cy="32" r="1.5" fill="#C78A70" />
            <circle cx="23" cy="32" r="1.5" fill="#8A9682" />
            <circle cx="29" cy="32" r="1.5" fill="#F5F3EC" fillOpacity="0.5" />
            <rect x="17" y="45" width="34" height="4" fill="#8A9682" fillOpacity="0.45" />
            <rect x="17" y="53" width="48" height="3" fill="currentColor" fillOpacity="0.35" />
            <rect x="17" y="60" width="28" height="3" fill="#C78A70" fillOpacity="0.45" />

            {/* Connected topology */}
            <path
              d="M 42 74 L 42 126 L 84 156 L 84 220 L 34 252 L 34 304 L 84 326"
              stroke="#C78A70"
              strokeOpacity="0.6"
              strokeWidth="1"
            />
            <circle cx="42" cy="126" r="3" fill="#8A9682" />
            <circle cx="84" cy="156" r="3" fill="#C78A70" />
            <circle cx="34" cy="252" r="3" fill="#F5F3EC" fillOpacity="0.8" />
            <circle cx="84" cy="326" r="3" fill="#8A9682" />
          </svg>
          <span
            className="ambient-particle absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#8A9682]"
            style={{
              animationDuration: "11s",
              offsetPath:
                "path('M 42 74 L 42 126 L 84 156 L 84 220 L 34 252 L 34 304 L 84 326')",
              boxShadow: "0 0 8px rgba(138, 150, 130, 0.85)",
            }}
          />
        </div>

        {/* Upper-center connected circuit trace & browser card visible on standard desktop/tablet */}
        <div className="hidden sm:block absolute top-14 right-[6%] min-[1300px]:right-[15%] h-[160px] w-[256px]">
          <svg
            className="ambient-pulse-line h-full w-full text-[#8A9682]/50"
            viewBox="0 0 256 160"
            fill="none"
          >
            <path
              d="M 16 132 L 86 64 L 168 64 L 236 20"
              stroke="currentColor"
              strokeWidth="1.15"
            />
            <path
              d="M 86 64 L 122 108 L 194 108"
              stroke="#C78A70"
              strokeOpacity="0.55"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
            <circle cx="16" cy="132" r="3" fill="#8A9682" />
            <circle cx="86" cy="64" r="3.5" fill="#C78A70" />
            <circle cx="236" cy="20" r="2.5" fill="#F5F3EC" fillOpacity="0.75" />
            <circle cx="194" cy="108" r="2.5" fill="#8A9682" />
          </svg>
          <span
            className="ambient-particle absolute top-0 left-0 h-2 w-2 rounded-full bg-[#C78A70]"
            style={{
              offsetPath: "path('M 16 132 L 86 64 L 168 64 L 236 20')",
              boxShadow: "0 0 10px rgba(199, 138, 112, 0.85)",
            }}
          />
        </div>

        {/* Outlined mini application window drifting gently in upper-center space */}
        <div className="ambient-float-y-slow hidden lg:flex flex-col gap-1.5 absolute top-24 left-[47%] h-16 w-24 border border-[#434A42]/75 bg-[#202320]/45 p-2">
          <div className="flex items-center gap-1">
            <span className="h-1 w-1 bg-[#C78A70]/80" />
            <span className="h-1 w-1 bg-[#8A9682]/80" />
            <span className="h-1 w-1 bg-[#56634F]/80" />
          </div>
          <span className="h-px w-full bg-[#3A403A]" />
          <span className="h-1 w-10 bg-[#8A9682]/45" />
          <span className="h-1 w-14 bg-[#C78A70]/35" />
        </div>

        {/* Floating code symbols */}
        <span className="ambient-float-y absolute top-24 right-[6%] sm:right-[4%] font-mono text-xs tracking-[0.14em] text-[#8A9682]/55">
          {"{ }"}
        </span>

        <span className="ambient-drift-xy hidden md:block absolute bottom-20 left-[11%] font-mono text-xs tracking-[0.14em] text-[#C78A70]/50">
          {"</>"}
        </span>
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
          className="ambient-glow-breathe hidden md:block absolute -top-16 right-[10%] h-64 w-64 rounded-full blur-3xl opacity-45 dark:opacity-65"
          style={{
            background:
              "radial-gradient(circle, rgba(119, 131, 111, 0.18) 0%, transparent 72%)",
          }}
        />

        {/* Left outer gutter: vertical technical rail + data points */}
        <div className="hidden min-[1300px]:block absolute top-14 left-4 h-[260px] w-24 text-[var(--accent-olive)] opacity-55 dark:opacity-60">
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
            <rect x="52" y="124" width="32" height="22" stroke="var(--accent-terracotta-ink)" strokeWidth="1" />
            <circle cx="28" cy="60" r="3" fill="var(--accent-terracotta-ink)" />
            <circle cx="28" cy="184" r="3" fill="currentColor" />
          </svg>
          <span className="ambient-float-y absolute top-[178px] left-[25px] h-1.5 w-1.5 rounded-full bg-[var(--accent-sage)]" />
        </div>

        {/* Right outer gutter: schema / document wireframe */}
        <div className="hidden min-[1300px]:block absolute bottom-12 right-4 h-[230px] w-24 text-[var(--accent-olive)] opacity-55 dark:opacity-60">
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
            <line x1="18" y1="46" x2="48" y2="46" stroke="var(--accent-terracotta-ink)" strokeWidth="1.2" />
            <line x1="18" y1="56" x2="44" y2="56" stroke="currentColor" strokeWidth="1" />
            <line x1="18" y1="65" x2="38" y2="65" stroke="currentColor" strokeWidth="1" />
            <path d="M 56 60 L 68 60 L 68 158 L 28 158" stroke="var(--accent-terracotta-ink)" strokeWidth="1" />
            <circle cx="68" cy="60" r="3" fill="currentColor" />
            <circle cx="28" cy="158" r="3" fill="var(--accent-terracotta-ink)" />
          </svg>
        </div>

        <span className="ambient-float-y-slow hidden lg:block absolute bottom-12 left-[6%] min-[1300px]:left-[9%] font-mono text-[11px] tracking-[0.18em] text-[var(--ink-muted)] opacity-35">
          {"[ 01 // PROFILE ]"}
        </span>
      </div>
    );
  }

  if (variant === "experience") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* Left outer gutter: Git commit branch timeline SVG */}
        <div className="hidden min-[1300px]:block absolute top-14 left-4 h-[250px] w-24 text-[var(--accent-olive)] opacity-55 dark:opacity-60">
          <svg className="h-full w-full" viewBox="0 0 96 250" fill="none">
            <line x1="28" y1="10" x2="28" y2="240" stroke="var(--border-strong)" strokeWidth="1.2" />
            <path d="M 28 54 C 58 54, 64 88, 64 114 C 64 146, 58 176, 28 176" stroke="var(--accent-terracotta-ink)" strokeWidth="1.2" />
            <circle cx="28" cy="54" r="3.5" fill="currentColor" />
            <circle cx="64" cy="114" r="3.5" fill="var(--accent-terracotta-ink)" />
            <circle cx="28" cy="176" r="3.5" fill="currentColor" />
          </svg>
          <span
            className="ambient-particle absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-[var(--accent-terracotta-ink)]"
            style={{
              animationDuration: "10s",
              offsetPath: "path('M 28 54 C 58 54, 64 88, 64 114 C 64 146, 58 176, 28 176')",
            }}
          />
        </div>

        {/* Right outer gutter: layout wireframe */}
        <div className="hidden min-[1300px]:block absolute bottom-14 right-4 h-[200px] w-24 text-[var(--accent-olive)] opacity-50 dark:opacity-55">
          <svg className="ambient-pulse-line h-full w-full" viewBox="0 0 96 200" fill="none">
            <rect x="14" y="24" width="66" height="52" stroke="currentColor" strokeWidth="1" />
            <line x1="14" y1="36" x2="80" y2="36" stroke="currentColor" strokeWidth="1" />
            <rect x="20" y="44" width="22" height="24" stroke="var(--accent-terracotta-ink)" strokeWidth="1" />
            <rect x="48" y="44" width="24" height="10" fill="currentColor" fillOpacity="0.2" />
            <rect x="48" y="58" width="24" height="10" fill="var(--accent-terracotta-ink)" fillOpacity="0.25" />
            <line x1="68" y1="90" x2="68" y2="188" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="4 4" />
          </svg>
        </div>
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
          className="ambient-glow-breathe hidden md:block absolute top-24 left-[8%] h-72 w-72 rounded-full blur-3xl opacity-35 dark:opacity-55"
          style={{
            background:
              "radial-gradient(circle, rgba(119, 131, 111, 0.16) 0%, transparent 72%)",
          }}
        />

        {/* Left outer gutter: AI Pipeline & Graph SVG */}
        <div className="hidden min-[1300px]:block absolute top-28 left-4 h-[420px] w-24 text-[var(--accent-olive)] opacity-55 dark:opacity-60">
          <svg className="h-full w-full" viewBox="0 0 96 420" fill="none">
            <line x1="28" y1="8" x2="28" y2="412" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="4 5" />
            <rect x="42" y="34" width="42" height="26" stroke="currentColor" strokeWidth="1" />
            <line x1="48" y1="47" x2="76" y2="47" stroke="var(--accent-terracotta-ink)" strokeWidth="1.2" />
            <path d="M 28 47 L 42 47" stroke="currentColor" strokeWidth="1" />

            <path d="M 28 130 L 66 156 L 66 216 L 28 242" stroke="var(--accent-terracotta-ink)" strokeWidth="1.1" />
            <circle cx="28" cy="130" r="3" fill="currentColor" />
            <circle cx="66" cy="186" r="4" stroke="var(--accent-terracotta-ink)" strokeWidth="1.2" fill="var(--surface-page)" />
            <circle cx="28" cy="242" r="3" fill="currentColor" />

            {/* Database cylinder wireframe */}
            <ellipse cx="58" cy="316" rx="20" ry="7" stroke="currentColor" strokeWidth="1" />
            <path d="M 38 316 L 38 352 C 38 356, 78 356, 78 352 L 78 316" stroke="currentColor" strokeWidth="1" />
            <path d="M 38 334 C 38 338, 78 338, 78 334" stroke="var(--accent-terracotta-ink)" strokeWidth="1" />
          </svg>
          <span
            className="ambient-particle absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-[var(--accent-terracotta-ink)]"
            style={{
              animationDuration: "11s",
              offsetPath: "path('M 28 130 L 66 156 L 66 216 L 28 242')",
            }}
          />
        </div>

        {/* Right outer gutter: Queue / State Node Diagram */}
        <div className="hidden min-[1300px]:block absolute bottom-32 right-4 h-[380px] w-24 text-[var(--accent-olive)] opacity-55 dark:opacity-60">
          <svg className="ambient-pulse-line h-full w-full" viewBox="0 0 96 380" fill="none">
            <line x1="68" y1="8" x2="68" y2="372" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="4 5" />
            <rect x="16" y="48" width="38" height="22" stroke="currentColor" strokeWidth="1" />
            <rect x="16" y="84" width="38" height="22" stroke="var(--accent-terracotta-ink)" strokeWidth="1" />
            <rect x="16" y="120" width="38" height="22" stroke="currentColor" strokeWidth="1" />
            <path d="M 54 59 L 68 59 M 54 95 L 68 95 M 54 131 L 68 131" stroke="currentColor" strokeWidth="1" />
            <path d="M 68 210 L 24 246 L 68 282 L 24 318" stroke="var(--accent-terracotta-ink)" strokeWidth="1" />
            <circle cx="24" cy="246" r="3" fill="var(--accent-terracotta-ink)" />
            <circle cx="68" cy="282" r="3" fill="currentColor" />
            <circle cx="24" cy="318" r="3" fill="currentColor" />
          </svg>
        </div>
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
          className="ambient-glow-breathe hidden md:block absolute -bottom-16 left-[8%] h-64 w-64 rounded-full blur-3xl opacity-35 dark:opacity-55"
          style={{
            animationDelay: "4s",
            background:
              "radial-gradient(circle, rgba(183, 123, 97, 0.16) 0%, transparent 72%)",
          }}
        />

        {/* Top-right connected technical trace with moving sage particle */}
        <div className="hidden sm:block absolute top-10 right-[5%] min-[1300px]:right-[9%] h-[112px] w-[160px]">
          <svg
            className="ambient-pulse-line h-full w-full text-[var(--accent-olive)] opacity-45 dark:opacity-50"
            viewBox="0 0 160 112"
            fill="none"
          >
            <path
              d="M 16 92 L 58 50 L 114 50 L 144 20"
              stroke="currentColor"
              strokeWidth="1.15"
            />
            <rect
              x="13"
              y="89"
              width="6"
              height="6"
              fill="var(--accent-terracotta-ink)"
            />
            <circle cx="144" cy="20" r="3" fill="currentColor" />
          </svg>
          <span
            className="ambient-particle hidden md:block absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-[var(--accent-olive)]"
            style={{
              animationDuration: "11s",
              offsetPath: "path('M 16 92 L 58 50 L 114 50 L 144 20')",
            }}
          />
        </div>

        {/* Left outer gutter: RDBMS schema wireframe */}
        <div className="hidden min-[1300px]:block absolute bottom-16 left-4 h-[230px] w-24 text-[var(--accent-olive)] opacity-55 dark:opacity-60">
          <svg className="h-full w-full" viewBox="0 0 96 230" fill="none">
            <line x1="28" y1="8" x2="28" y2="222" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="4 4" />
            <rect x="42" y="34" width="42" height="58" stroke="currentColor" strokeWidth="1" />
            <line x1="42" y1="50" x2="84" y2="50" stroke="currentColor" strokeWidth="1" />
            <line x1="48" y1="62" x2="76" y2="62" stroke="var(--accent-terracotta-ink)" strokeWidth="1.1" />
            <line x1="48" y1="74" x2="72" y2="74" stroke="currentColor" strokeWidth="1" />
            <path d="M 28 63 L 42 63" stroke="var(--accent-terracotta-ink)" strokeWidth="1" />
            <circle cx="28" cy="148" r="3" fill="currentColor" />
          </svg>
        </div>

        <span className="ambient-drift-xy hidden lg:block absolute bottom-16 right-[7%] font-mono text-xs tracking-[0.16em] text-[var(--accent-terracotta-ink)] opacity-40">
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
        {/* Outer gutter linked blockchain/node blocks */}
        <div className="hidden min-[1300px]:block absolute top-14 right-4 h-[220px] w-24 text-[var(--accent-olive)] opacity-55 dark:opacity-60">
          <svg className="ambient-pulse-line h-full w-full" viewBox="0 0 96 220" fill="none">
            <rect x="34" y="20" width="28" height="28" stroke="currentColor" strokeWidth="1" />
            <line x1="48" y1="48" x2="48" y2="86" stroke="var(--accent-terracotta-ink)" strokeWidth="1.1" />
            <rect x="34" y="86" width="28" height="28" stroke="var(--accent-terracotta-ink)" strokeWidth="1" />
            <line x1="48" y1="114" x2="48" y2="152" stroke="currentColor" strokeWidth="1.1" />
            <rect x="34" y="152" width="28" height="28" stroke="currentColor" strokeWidth="1" />
            <circle cx="48" cy="34" r="2.5" fill="var(--accent-terracotta-ink)" />
            <circle cx="48" cy="100" r="2.5" fill="currentColor" />
            <circle cx="48" cy="166" r="2.5" fill="var(--accent-terracotta-ink)" />
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Contact minimal endpoint signal */}
      <div className="hidden min-[1300px]:block absolute top-16 right-6 h-32 w-24 text-[var(--accent-olive)] opacity-45 dark:opacity-55">
        <svg className="ambient-pulse-line h-full w-full" viewBox="0 0 96 128" fill="none">
          <path d="M 16 96 L 52 60 L 80 60" stroke="currentColor" strokeWidth="1" />
          <circle cx="16" cy="96" r="3" fill="var(--accent-terracotta-ink)" />
          <circle cx="80" cy="60" r="3" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}
