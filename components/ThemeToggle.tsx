"use client";

import { useSyncExternalStore } from "react";

const themeQuery = "(prefers-color-scheme: dark)";
const themeEvent = "portfolio-theme-change";

function subscribe(update: () => void) {
  const media = window.matchMedia(themeQuery);
  media.addEventListener("change", update);
  window.addEventListener(themeEvent, update);
  return () => {
    media.removeEventListener("change", update);
    window.removeEventListener(themeEvent, update);
  };
}

function isDark() {
  const theme = document.documentElement.dataset.theme;
  return theme ? theme === "dark" : window.matchMedia(themeQuery).matches;
}

export function ThemeToggle({ light, dark }: { light: string; dark: string }) {
  const darkActive = useSyncExternalStore(subscribe, isDark, () => false);

  function toggle() {
    const theme = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // The document keeps the selection for this visit.
    }
    window.dispatchEvent(new Event(themeEvent));
  }

  const label = darkActive ? light : dark;
  return (
    <button className="theme-button" type="button" onClick={toggle} aria-label={label} title={label}>
      <span aria-hidden="true" className="theme-icon sun">☀</span>
      <span aria-hidden="true" className="theme-icon moon">☾</span>
    </button>
  );
}
