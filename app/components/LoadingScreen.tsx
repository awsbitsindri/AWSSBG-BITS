"use client";

import { useEffect, useState } from "react";
import { markLoaderDone } from "./loader-state";
import { BRAND, GlyphTile, type GlyphName } from "./PixelArt";
import LogoMark from "./LogoMark";

const LOADER_TILES: { color: string; glyph: GlyphName }[] = [
  { color: BRAND.orange, glyph: "target" },
  { color: BRAND.lime, glyph: "dots" },
  { color: BRAND.blue, glyph: "spark" },
  { color: BRAND.violet, glyph: "bars" },
  { color: BRAND.pink, glyph: "play" },
  { color: BRAND.sun, glyph: "check" },
  { color: BRAND.aqua, glyph: "wave" },
  { color: BRAND.coral, glyph: "frame" },
  { color: BRAND.blue, glyph: "target" },
  { color: BRAND.violet, glyph: "pen" },
  { color: BRAND.orange, glyph: "wave" },
  { color: BRAND.lime, glyph: "plus" },
];

const ACCENTS = [
  BRAND.orange,
  BRAND.lime,
  BRAND.blue,
  BRAND.pink,
  BRAND.violet,
];

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const minDuration = reduceMotion ? 100 : 1400;
    const startedAt = performance.now();
    const previousOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    let leaveTimer: ReturnType<typeof setTimeout> | undefined;
    let removeTimer: ReturnType<typeof setTimeout> | undefined;
    let finished = false;

    const beginExit = () => {
      const remaining = Math.max(0, minDuration - (performance.now() - startedAt));
      leaveTimer = setTimeout(() => {
        setLeaving(true);
        removeTimer = setTimeout(
          () => {
            document.body.style.overflow = previousOverflow;
            document.documentElement.style.overflow = previousHtmlOverflow;
            setVisible(false);
            markLoaderDone();
          },
          reduceMotion ? 0 : 550,
        );
      }, remaining);
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      beginExit();
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    // Never hold the page hostage if the load event is slow or blocked.
    const fallback = setTimeout(finish, 4500);

    return () => {
      clearTimeout(fallback);
      clearTimeout(leaveTimer);
      clearTimeout(removeTimer);
      window.removeEventListener("load", finish);
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <span className="sr-only" role="status" aria-live="polite">
        Loading AWSSBG BITS
      </span>
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[100] flex flex-col bg-paper bg-blueprint transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${
          leaving
            ? "pointer-events-none -translate-y-full opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted sm:px-8 sm:py-6">
          <span className="flex items-center gap-2">
            <span
              className="h-2 w-2"
              style={{ backgroundColor: BRAND.orange }}
            />
            AWSSBG / BITS
          </span>
          <span className="hidden sm:inline">
            AWS Student Builder Group · BIT Sindri
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center px-4">
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
            {LOADER_TILES.map((tile, index) => (
              <GlyphTile
                key={`${tile.glyph}-${index}`}
                color={tile.color}
                glyph={tile.glyph}
                size="md"
                className="loader-tile"
                style={{ animationDelay: `${index * 55}ms` }}
              />
            ))}
          </div>

          <div className="loader-enter mt-8 flex items-center gap-3">
            <LogoMark className="h-8 w-8 sm:h-9 sm:w-9" />
            <span className="font-mono text-xl font-bold tracking-[-0.05em] text-ink sm:text-2xl">
              AWSSBG<span className="text-[#0578ff]">/</span>BITS
            </span>
          </div>
          <p className="loader-enter mt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted [animation-delay:250ms]">
            Building the builder community
          </p>
        </div>

        <div className="px-5 pb-6 sm:px-8 sm:pb-8">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-2 flex items-center justify-between gap-4 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              <span>Loading the pixel grid</span>
              <span className="flex items-center gap-1" aria-hidden="true">
                {ACCENTS.map((color) => (
                  <span
                    key={color}
                    className="hidden h-2 w-2 sm:block"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </span>
            </div>
            <div className="h-2.5 border border-line bg-surface-2 p-[2px]">
              <div className="loader-bar h-full bg-ink" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
