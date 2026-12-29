"use client";

import { useEffect, useState } from "react";
import { headingColor } from "./PixelArt";

export type PhraseItem = {
  title: string;
  description: string;
};

export default function PhraseCarousel({
  items,
  intervalMs = 4600,
  ariaLabel,
}: {
  items: readonly PhraseItem[];
  intervalMs?: number;
  ariaLabel: string;
}) {
  const [state, setState] = useState<{
    active: number;
    previous: number | null;
    cycle: number;
  }>({ active: 0, previous: null, cycle: 0 });
  const { active, previous, cycle } = state;

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setState((current) => ({
        active: (current.active + 1) % items.length,
        previous: current.active,
        cycle: current.cycle + 1,
      }));
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs, items.length]);

  const activeItem = items[active];
  const previousItem = previous === null ? null : items[previous];

  return (
    <div
      className="loop-carousel"
      role="region"
      aria-label={ariaLabel}
      aria-live="polite"
    >
      {previousItem && previous !== null && (
        <div
          key={`exit-${previous}-${cycle}`}
          className="loop-phrase-slot loop-phrase-exit"
          aria-hidden="true"
        >
          <h3
            style={{ color: headingColor(previousItem.title) }}
            className="loop-phrase-title"
          >
            {previousItem.title}
          </h3>
          <p className="loop-phrase-copy">{previousItem.description}</p>
        </div>
      )}

      <div
        key={`active-${active}-${cycle}`}
        className="loop-phrase-slot loop-phrase-enter"
      >
        <h3
          style={{ color: headingColor(activeItem.title) }}
          className="loop-phrase-title"
        >
          {activeItem.title}
        </h3>
        <p className="loop-phrase-copy">{activeItem.description}</p>
      </div>
    </div>
  );
}
