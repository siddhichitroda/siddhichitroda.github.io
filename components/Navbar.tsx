"use client";

import { ArrowDownToLine, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { ThemeCord } from "./ThemeCord";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";
  const isWorldRoute = pathname?.startsWith("/world") ?? false;

  const [scrollActiveId, setScrollActiveId] = useState<string>("home");
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [resumeNotice, setResumeNotice] = useState<string | null>(null);

  const activeId = isHome
    ? scrollActiveId
    : isWorldRoute
      ? "worlds"
      : "";

  useEffect(() => {
    const sectionIds = portfolioData.navItems.map((item) => item.id);

    const updateScrollState = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0
          ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100))
          : 0;
      setScrollProgress(progress);

      if (!isHome) return;

      const scrollBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (scrollBottom) {
        setScrollActiveId(sectionIds[sectionIds.length - 1]);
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
      setScrollActiveId(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [isHome]);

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

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-[var(--border-hairline)] bg-[var(--surface-page)]/92 text-[var(--ink-primary)] backdrop-blur-md transition-colors duration-300">
      <div className="relative">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 pl-5 pr-14 sm:px-6 sm:pr-20 lg:px-8 lg:pr-24">
          {/* Left: Brand Title */}
          <Link
            href={isHome ? "#home" : "/"}
            prefetch={false}
            className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-coral)]"
          >
            <span
              className="h-2.5 w-2.5 rounded-full bg-[var(--accent-coral)] shrink-0"
              aria-hidden="true"
            />
            <span className="font-[family-name:var(--font-manrope)] text-xs sm:text-sm font-bold tracking-[0.14em] uppercase whitespace-nowrap">
              {portfolioData.person.brandName}
            </span>
          </Link>

          {/* Center/Right: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-5 lg:gap-7"
          >
            {portfolioData.navItems.map((item) => {
              const isActive = activeId === item.id;
              const linkHref = isHome ? item.href : `/${item.href}`;
              return (
                <Link
                  key={item.id}
                  href={linkHref}
                  prefetch={false}
                  onClick={() => {
                    if (isHome) setScrollActiveId(item.id);
                  }}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-1 text-[13px] tracking-[0.02em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-coral)] ${
                    isActive
                      ? "font-semibold text-[var(--ink-primary)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[var(--accent-coral)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Actions + Hanging Theme Cord on outer edge */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <a
              href={portfolioData.person.resumePath}
              onClick={handleResumeClick}
              className="hidden sm:inline-flex h-9 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-paper)] px-4 text-xs font-medium tracking-[0.04em] uppercase text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--accent-coral)] hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-coral)]"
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
              className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-paper)] text-[var(--ink-primary)] hover:bg-[var(--surface-muted)] transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Scroll progress indicator */}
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
                "linear-gradient(90deg, #1A1818 0%, #6B5C5C 36%, #C4B0B0 70%, #A4552C 100%)",
            }}
          />
        </div>
      </div>

      {/* Resume configuration notice */}
      {resumeNotice && (
        <div
          role="status"
          className="border-t border-[var(--border-hairline)] bg-[var(--surface-paper)] px-6 py-2.5 text-xs text-[var(--ink-primary)]"
        >
          <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4">
            <p>{resumeNotice}</p>
            <button
              type="button"
              onClick={() => setResumeNotice(null)}
              aria-label="Dismiss resume notice"
              className="shrink-0 text-[var(--accent-coral-ink)] underline underline-offset-4 cursor-pointer"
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
          className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--surface-page)] px-6 py-5 text-[var(--ink-primary)] transition-colors"
        >
          <ul className="flex flex-col divide-y divide-[var(--border-hairline)]">
            {portfolioData.navItems.map((item) => {
              const isActive = activeId === item.id;
              const linkHref = isHome ? item.href : `/${item.href}`;
              return (
                <li key={item.id}>
                  <Link
                    href={linkHref}
                    prefetch={false}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between py-3 text-sm tracking-[0.02em] ${
                      isActive ? "font-semibold text-[var(--accent-coral-ink)]" : ""
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] opacity-50">↗</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-4 border-t border-[var(--border-hairline)]">
            <a
              href={portfolioData.person.resumePath}
              onClick={(e) => {
                setMobileOpen(false);
                void handleResumeClick(e);
              }}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-paper)] text-xs font-medium tracking-[0.06em] uppercase text-[var(--ink-primary)]"
            >
              <span>Download Resume</span>
              <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
    <ThemeCord />
    </>
  );
}
