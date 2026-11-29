"use client";

import { MoonIcon, SunIcon } from "@/components/icons";
import { applyTheme, currentTheme, switchTheme } from "@/lib/theme";

const ThemeToggle = () => {
  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = currentTheme("dark") === "light" ? "dark" : "light";
    switchTheme(() => applyTheme(next), event);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className="grid place-items-center h-10 w-10 rounded-full border border-border bg-secondary text-primary shadow-card transition hover:text-text hover:border-border-strong"
    >
      <MoonIcon className="theme-when-light h-5 w-5" />
      <SunIcon className="theme-when-dark h-5 w-5" />
    </button>
  );
};

export default ThemeToggle;
