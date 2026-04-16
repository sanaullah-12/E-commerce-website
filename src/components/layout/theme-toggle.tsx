"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const emptySubscribe = () => () => {};

export const ThemeToggle = () => {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isHydrated || !resolvedTheme) {
    return <div className="h-10 w-[76px] rounded-full bg-[var(--color-muted)]" />;
  }

  const activeTheme = theme === "system" ? resolvedTheme : theme;
  const isDark = activeTheme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="group relative flex h-10 w-[76px] items-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-1 shadow-soft transition"
    >
      <span
        className="absolute h-8 w-8 rounded-full bg-[var(--color-primary)] shadow-md transition-transform duration-300"
        style={{ transform: `translateX(${isDark ? "34px" : "0px"})` }}
      />
      <span className="relative z-10 flex w-full items-center justify-between px-1 text-white">
        <Sun className="h-4 w-4" />
        <Moon className="h-4 w-4" />
      </span>
    </button>
  );
};
