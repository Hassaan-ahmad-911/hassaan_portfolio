"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "./ui/Icons";

type Theme = "light" | "dark";
const THEME_COLOR: Record<Theme, string> = { light: "#ffffff", dark: "#0a0a0b" };

function apply(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  // Keep the browser UI (address bar on phones) the same colour as the page.
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", THEME_COLOR[theme]));
}

/**
 * Light / dark switch. The theme itself is set before first paint by the script in
 * app/layout.tsx (saved choice → OS preference → light); this only flips and saves it.
 * The icon is chosen by CSS, so server and client render the same markup.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    setDark(current === "dark");
    // Only pin the address-bar colour once the user has chosen; otherwise the media queries handle it.
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {}
    if (saved) apply(current);
  }, []);

  function toggle() {
    const next: Theme = dark ? "light" : "dark";
    apply(next);
    setDark(next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label="Dark theme"
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
      className={`grid size-11 place-items-center rounded-[10px] border border-line-4 text-fg transition-colors duration-300 hover:border-fg ${className}`}
    >
      <Moon size={18} className="dark:hidden" />
      <Sun size={18} className="hidden dark:block" />
    </button>
  );
}
