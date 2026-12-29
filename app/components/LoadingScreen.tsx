"use client";

import { useEffect, useRef, useState } from "react";
import { markLoaderDone } from "./loader-state";
import { BRAND, GlyphTile, type GlyphName } from "./PixelArt";
import BrandLockup from "./BrandLockup";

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

const MORPH_DELAY_MS = 100;
const MORPH_MS = 1400;
const HANDOFF_MS = 260;

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [morphing, setMorphing] = useState(false);
  const [handoff, setHandoff] = useState(false);
  const brandRef = useRef<HTMLDivElement>(null);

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
    let morphAnimation: Animation | undefined;
    let finished = false;
    let markedDone = false;

    const restoreScroll = () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };

    const finishLoader = () => {
      if (markedDone) return;
      markedDone = true;
      markLoaderDone();
    };

    const complete = () => {
      restoreScroll();
      setVisible(false);
      finishLoader();
    };

    const beginExit = () => {
      const remaining = Math.max(0, minDuration - (performance.now() - startedAt));
      leaveTimer = setTimeout(() => {
        if (reduceMotion) {
          complete();
          return;
        }

        const brandEl = brandRef.current;
        const navBrandEl = document.querySelector<HTMLElement>(
          "[data-nav-brand]",
        );

        if (brandEl && navBrandEl) {
          const from = brandEl.getBoundingClientRect();
          const to = navBrandEl.getBoundingClientRect();

          if (
            from.width > 0 &&
            from.height > 0 &&
            to.width > 0 &&
            to.height > 0
          ) {
            setMorphing(true);

            morphAnimation = brandEl.animate(
              [
                { transform: "translate(0px, 0px) scale(1, 1)" },
                {
                  transform: `translate(${to.left - from.left}px, ${
                    to.top - from.top
                  }px) scale(${to.width / from.width}, ${
                    to.height / from.height
                  })`,
                },
              ],
              {
                delay: MORPH_DELAY_MS,
                duration: MORPH_MS,
                easing: "cubic-bezier(0.65, 0, 0.35, 1)",
                fill: "forwards",
              },
            );

            morphAnimation.onfinish = () => {
              // Cross-fade the loader brand into the navbar brand in place.
              setHandoff(true);
              finishLoader();
              removeTimer = setTimeout(complete, HANDOFF_MS + 20);
            };
            return;
          }
        }

        // Fallback when there is no navbar brand to morph into.
        setLeaving(true);
        removeTimer = setTimeout(complete, 550);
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
      morphAnimation?.cancel();
      window.removeEventListener("load", finish);
      restoreScroll();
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
        className={`fixed inset-0 z-[100] ${
          leaving
            ? "pointer-events-none -translate-y-full opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]"
            : "translate-y-0 opacity-100"
        }`}
      >
        <div
          className={`absolute inset-0 bg-paper bg-blueprint transition-opacity duration-[1000ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${
            morphing ? "opacity-0" : "opacity-100"
          }`}
        />

        <div
          className={`relative flex h-full flex-col ${
            morphing ? "pointer-events-none" : ""
          }`}
        >
          <div
            className={`flex items-center justify-between gap-4 px-5 py-5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted transition-opacity duration-[550ms] ease-out sm:px-8 sm:py-6 ${
              morphing ? "opacity-0" : "opacity-100"
            }`}
          >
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
            <div
              className={`grid grid-cols-4 gap-1.5 transition-[opacity,transform] duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-2 ${
                morphing ? "scale-90 opacity-0" : "scale-100 opacity-100"
              }`}
            >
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

            <div
              ref={brandRef}
              className={`relative z-10 mt-8 flex origin-top-left will-change-transform transition-opacity duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                handoff ? "opacity-0" : "opacity-100"
              }`}
            >
              <div className={morphing ? "flex" : "loader-enter flex"}>
                <BrandLockup
                  slashColor={morphing || leaving ? "#ff9900" : "#0578ff"}
                />
              </div>
            </div>

            <div
              className={`mt-3 transition-opacity duration-[550ms] ease-out ${
                morphing ? "opacity-0" : "opacity-100"
              }`}
            >
              <p className="loader-enter font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted [animation-delay:250ms]">
                Building the builder community
              </p>
            </div>
          </div>

          <div
            className={`px-5 pb-6 transition-opacity duration-[550ms] ease-out sm:px-8 sm:pb-8 ${
              morphing ? "opacity-0" : "opacity-100"
            }`}
          >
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
      </div>
    </>
  );
}
