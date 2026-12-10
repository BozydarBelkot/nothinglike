"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ className }: { className?: string }) {
  function toggleTheme() {
    const root = document.documentElement;
    const next =
      root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      window.localStorage.setItem("jastrzab-theme", next);
    } catch {
      /* storage can be blocked; the theme still changes for this visit */
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch colour theme"
      title="Switch colour theme"
      className={`grid h-9 w-9 place-items-center border border-transparent text-fg transition-colors hover:border-line ${className ?? ""}`}
    >
      <Moon className="hidden h-[14px] w-[14px] dark:block" strokeWidth={1.4} aria-hidden />
      <Sun className="h-[14px] w-[14px] dark:hidden" strokeWidth={1.4} aria-hidden />
    </button>
  );
}
