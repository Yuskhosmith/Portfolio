"use client";

import { MoonIcon, SunIcon } from "@/components/icons";
import { applyTheme, currentTheme, switchTheme } from "@/lib/theme";

const EditionToggle = () => {
  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = currentTheme("light") === "dark" ? "light" : "dark";
    switchTheme(() => applyTheme(next, { syncThemeColor: true }), event);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between the day and night editions"
      title="Switch edition"
      className="d-toggle"
    >
      <span className="d-toggle__label" aria-hidden="true">
        <span className="d-day">Day edition</span>
        <span className="d-night">Night edition</span>
      </span>
      <span className="d-toggle__ic" aria-hidden="true">
        <SunIcon className="d-ic d-day" />
        <MoonIcon className="d-ic d-night" />
      </span>
    </button>
  );
};

export default EditionToggle;
