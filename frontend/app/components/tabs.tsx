"use client";

import {
  useId,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

type TabsProps = {
  label: string;
  items: readonly { title: string; content: ReactNode }[];
  className?: string;
};

export function Tabs({ label, items, className }: TabsProps) {
  const id = useId();
  const [selected, setSelected] = useState(0);
  const active = selected < items.length ? selected : 0;

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const targets: Record<string, number> = {
      ArrowLeft: (active + items.length - 1) % items.length,
      ArrowRight: (active + 1) % items.length,
      Home: 0,
      End: items.length - 1,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    event.currentTarget.querySelectorAll("button")[next].focus();
  }

  if (!items.length) return null;

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        className="tab-list flex gap-1 font-mono text-[clamp(0.8125rem,3.9vw,1rem)] md:gap-[0.9cqw] md:text-[max(1rem,2.15cqw)]"
        onKeyDown={handleKeyDown}
      >
        {items.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setSelected(index)}
            className="relative flex min-h-11 min-w-max flex-1 touch-manipulation items-center justify-center whitespace-nowrap font-semibold md:min-h-[max(2.75rem,4.5cqw)]"
          >
            {title}
          </button>
        ))}
      </div>
      {/* Share one grid cell so the tallest panel sets a stable card height. */}
      <div className="grid grid-cols-1 pt-3 md:pt-4">
        {items.map(({ title, content }, index) => (
          <div
            key={title}
            id={`${id}-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${index}`}
            inert={active !== index}
            tabIndex={0}
            className="tab-panel col-start-1 row-start-1"
          >
            {content}
          </div>
        ))}
      </div>
    </div>
  );
}
