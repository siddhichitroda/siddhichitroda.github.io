"use client";

import { ArrowDownToLine, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState, useSyncExternalStore } from "react";
import { portfolioData } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

const emptySubscribe = () => () => {};

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [overHero, setOverHero] = useState<boolean>(true);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [resumeNotice, setResumeNotice] = useState<string | null>(null);
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const heroEl = document.getElementById("home");
    const sectionIds = portfolioData.navItems.map((item) => item.id);

    const updateScrollState = () => {
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setOverHero(rect.bottom > 72);
      } else {
        setOverHero(window.scrollY < 400);
      }

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0
          ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100))
          : 0;
      setScrollProgress(progress);

      // Determine active section deterministically regardless of section height
      const scrollBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (scrollBottom) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 140) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setResumeNotice(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleResumeClick = async (
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    e.preventDefault();
    const resumeUrl = portfolioData.person.resumePath;

    try {
      const response = await fetch(resumeUrl, { method: "HEAD" });
      if (response.ok) {
        const link = document.createElement("a");
        link.href = resumeUrl;
        link.download = "Siddhi_Chitroda_Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setResumeNotice(null);
        return;
      }
    } catch {
      // Fallback handled below
    }

    setResumeNotice(
      "Resume PDF is not uploaded yet. Add your PDF at public/resume/Siddhi_Chitroda_Resume.pdf to enable download."
    );
  };

  // In full dark mode, navbar always uses dark surface.
  // In default hybrid mode, navbar adapts seamlessly between dark hero and light ivory sections.
  const isDarkSurface = mounted ? resolvedTheme === "dark" || overHero : overHero;

  const headerClasses = isDarkSurface
    ? "bg-[#171A18]/92 text-[#F5F3EC] border-[#2A2E2A]"
    : "bg-[#F5F3EC]/92 text-[#171A18] border-[#DCD9CE]";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${headerClasses}`}
    >
      <div className="relative">
        <div className="mx-auto flex h-16 max-w-[1080px] items-center justify-between gap-4 lg:gap-6 px-6 lg:px-8">
        {/* Left: Brand Wordmark */}
        <a
          href="#home"
          className="font-[family-name:var(--font-manrope)] text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-sage)]"
        >
          {portfolioData.person.brandName}
        </a>

        {/* Center/Right: Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-4 lg:gap-7"
        >
          {portfolioData.navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1 text-[13px] tracking-[0.02em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-sage)] ${
                  isActive
                    ? isDarkSurface
                      ? "text-[#F5F3EC] font-medium"
                      : "text-[#171A18] font-medium"
                    : isDarkSurface
                    ? "text-[#A7ACA3] hover:text-[#F5F3EC]"
                    : "text-[#5A6058] hover:text-[#171A18]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#B77B61]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle onHeroSurface={isDarkSurface} />

          <a
            href={portfolioData.person.resumePath}
            onClick={handleResumeClick}
            className={`hidden sm:inline-flex h-9 items-center gap-2 border px-3.5 text-xs font-medium tracking-[0.04em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-sage)] ${
              isDarkSurface
                ? "border-[#363B36] bg-[#202320] text-[#F5F3EC] hover:border-[#77836F] hover:bg-[#282C28]"
                : "border-[#C5C1B4] bg-[#FBFAF6] text-[#171A18] hover:border-[#56634F] hover:bg-[#ECE9DF]"
            }`}
          >
            <span>Resume</span>
            <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`inline-flex md:hidden h-9 w-9 items-center justify-center border transition-colors ${
              isDarkSurface
                ? "border-[#323732] text-[#F5F3EC] hover:bg-[#242824]"
                : "border-[var(--border-hairline)] text-[var(--ink-primary)] hover:bg-[var(--surface-muted)]"
            }`}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
        </div>

        {/* Scroll progress indicator along bottom edge of fixed navigation bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden"
        >
          <div
            data-testid="scroll-progress-bar"
            className="h-full transition-[width] duration-75 ease-out motion-reduce:transition-none"
            style={{
              width: `${scrollProgress}%`,
              background:
                "linear-gradient(90deg, #56634F 0%, #77836F 48%, #B77B61 100%)",
            }}
          />
        </div>
      </div>

      {/* Resume configuration notice */}
      {resumeNotice && (
        <div
          role="status"
          className="border-t border-[#2E332E] bg-[#202320] px-6 py-2.5 text-xs text-[#E5E3DA]"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
            <p>{resumeNotice}</p>
            <button
              type="button"
              onClick={() => setResumeNotice(null)}
              aria-label="Dismiss resume notice"
              className="shrink-0 text-[#B77B61] hover:text-[#F5F3EC] underline underline-offset-4 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={`md:hidden border-t px-6 py-5 transition-colors ${
            isDarkSurface
              ? "border-[#2A2E2A] bg-[#171A18] text-[#F5F3EC]"
              : "border-[#DCD9CE] bg-[#F5F3EC] text-[#171A18]"
          }`}
        >
          <ul className="flex flex-col divide-y divide-current/10">
            {portfolioData.navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between py-3 text-sm tracking-[0.02em] ${
                      isActive ? "font-semibold text-[#B77B61]" : ""
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] opacity-50">
                      ↗
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-4 border-t border-current/10">
            <a
              href={portfolioData.person.resumePath}
              onClick={(e) => {
                setMobileOpen(false);
                void handleResumeClick(e);
              }}
              className={`flex h-10 w-full items-center justify-center gap-2 border text-xs font-medium tracking-[0.06em] uppercase ${
                isDarkSurface
                  ? "border-[#363B36] bg-[#202320] text-[#F5F3EC]"
                  : "border-[#C5C1B4] bg-[#FBFAF6] text-[#171A18]"
              }`}
            >
              <span>Download Resume</span>
              <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
