"use client";

import { useEffect, useState, type ReactNode } from "react";

const noticeDuration = 2100;

function EffectNotice({ theme }: { theme: "light" | "dark" }) {
  return (
    <div
      className="theme-notice"
      data-mode={theme}
      style={{ animationDuration: `${noticeDuration}ms` }}
    >
      <svg aria-hidden="true" width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
        <path d="M1 5h2V3h2V1h4v2h2v2h2v3H9V6H5v2H1zM1 12h2v-2h2V8h4v2h2v2h2v3H9v-2H5v2H1z" />
      </svg>
      {theme === "dark" ? "Night Owl buff applied" : "Touch Grass debuff applied"}
    </div>
  );
}

export function AvatarStage({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState<"light" | "dark" | null>(null);
  const [reacting, setReacting] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [greeting, setGreeting] = useState(false);

  useEffect(() => {
    let noticeTimer: number;
    let speechTimer: number;
    function onThemeChange() {
      const dark = document.documentElement.dataset.theme === "dark";
      setNotice(dark ? "dark" : "light");
      setGreeting(false);
      setReacting(!dark);
      window.clearTimeout(noticeTimer);
      window.clearTimeout(speechTimer);
      noticeTimer = window.setTimeout(() => setNotice(null), noticeDuration);
      if (!dark) speechTimer = window.setTimeout(() => setReacting(false), 3500);
    }
    window.addEventListener("themechange", onThemeChange);
    return () => {
      window.removeEventListener("themechange", onThemeChange);
      window.clearTimeout(noticeTimer);
      window.clearTimeout(speechTimer);
    };
  }, []);

  useEffect(() => {
    if (!greeting) return;
    const timer = window.setTimeout(() => setGreeting(false), 2500);
    return () => window.clearTimeout(timer);
  }, [greeting]);

  const speech = reacting
    ? "Turn the darn lights off."
    : hovered || greeting ? "Hey, I am Manas." : null;

  return (
    <>
      <div className="avatar-stage relative w-full">
        {children}
        <button
          type="button"
          aria-label="Say hello to Manas"
          className="absolute inset-y-0 left-1/2 aspect-[3/5] h-full max-w-full -translate-x-1/2 touch-manipulation"
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") setHovered(true);
          }}
          onPointerLeave={() => setHovered(false)}
          onClick={() => setGreeting(true)}
        />
      </div>
      <div role="status" className="pointer-events-none absolute inset-0 font-mono">
        {speech && <span className="avatar-speech" data-reaction={reacting}>{speech}</span>}
        {notice && <EffectNotice key={notice} theme={notice} />}
      </div>
    </>
  );
}
