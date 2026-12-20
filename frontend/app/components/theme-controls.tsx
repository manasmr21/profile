"use client";

import { useSyncExternalStore } from "react";

const systemTheme = "(prefers-color-scheme: dark)";

function subscribeToTheme(update: () => void) {
  const media = window.matchMedia(systemTheme);
  media.addEventListener("change", update);
  window.addEventListener("themechange", update);
  return () => {
    media.removeEventListener("change", update);
    window.removeEventListener("themechange", update);
  };
}

function currentTheme() {
  return (
    document.documentElement.dataset.theme ??
    (window.matchMedia(systemTheme).matches ? "dark" : "light")
  );
}

function selectTheme(theme: "light" | "dark") {
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event("themechange"));
  try {
    localStorage.setItem("profile-theme", theme);
  } catch {
    // The selection still works for this page when storage is blocked.
  }
}

export function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribeToTheme, currentTheme, () => null);
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-label="Dark mode"
      aria-checked={isDark}
      onClick={() => selectTheme(isDark ? "light" : "dark")}
      className="theme-switch grid h-12 w-[72px] shrink-0 touch-manipulation place-items-center rounded-full"
    >
      <span className="switch-track" aria-hidden="true">
        <span className="switch-thumb">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <g className="light-only">
              <circle cx="12" cy="12" r="5.5" />
              <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
            </g>
            <path className="dark-only" d="M21.5 14.3A9.8 9.8 0 0 1 9.7 2.5a9.8 9.8 0 1 0 11.8 11.8Z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
