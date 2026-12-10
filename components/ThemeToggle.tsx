"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const surfaceClasses =
    "border-[var(--border-strong)] bg-[var(--surface-paper)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)] hover:bg-[var(--surface-muted)]";

  if (!mounted) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${surfaceClasses}`}
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={
        isDark ? "Switch to warm oat light theme" : "Switch to deep forest dark theme"
      }
      title={
        isDark ? "Switch to Warm Oat theme" : "Switch to Deep Forest dark mode"
      }
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-coral)] ${surfaceClasses}`}
    >
      {isDark ? (
        <Moon className="h-4 w-4 text-[var(--accent-marigold)]" aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4 text-[var(--accent-coral)]" aria-hidden="true" />
      )}
    </button>
  );
}
