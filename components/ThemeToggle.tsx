"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

interface ThemeToggleProps {
  onHeroSurface?: boolean;
}

const emptySubscribe = () => () => {};

export function ThemeToggle({ onHeroSurface = false }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const surfaceClasses = onHeroSurface
    ? "border-[#323732] text-[#F5F3EC] hover:border-[#77836F] hover:bg-[#242824]"
    : "border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-sage)] hover:bg-[var(--surface-muted)]";

  if (!mounted) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex h-9 w-9 items-center justify-center border transition-colors ${surfaceClasses}`}
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={
        isDark
          ? "Switch to light hybrid theme"
          : "Switch to full dark theme"
      }
      title={
        isDark
          ? "Switch to default hybrid appearance"
          : "Switch to dark mode"
      }
      className={`inline-flex h-9 w-9 items-center justify-center border transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-sage)] ${surfaceClasses}`}
    >
      {isDark ? (
        <Moon className="h-4 w-4 text-[#C78A70]" aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4 text-[#B77B61]" aria-hidden="true" />
      )}
    </button>
  );
}
