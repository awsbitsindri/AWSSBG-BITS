"use client";

import { useEffect, useRef } from "react";
import { BRAND, Glyph, MOSAICS } from "./PixelArt";

const BANNER_TILES = MOSAICS.banner.tiles;
const GRID_TILES = MOSAICS.grid.tiles;

// Match each banner tile to a grid cell of the same colour so tiles keep their
// identity while the strip rearranges into the 4x3 grid.
const GRID_INDEX_BY_BANNER = [8, 1, 10, 3, 4, 6, 5, 7, 11, 2, 9, 0];

// Per-stage smoothing time constant for the scroll-linked morph.
const FOLLOW_TAU = 0.16;
const SETTLE_EPS = 0.0008;

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(value: number) {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function hexToRgb(hex: string) {
  const value = Number.parseInt(hex.replace("#", ""), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255] as const;
}

const BANNER_COLORS = BANNER_TILES.map((tile) => hexToRgb(tile.color));
const GRID_COLORS = GRID_INDEX_BY_BANNER.map((index) =>
  hexToRgb(GRID_TILES[index].color),
);

export default function MorphMosaic() {
  const rootRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let frame = 0;
    let lastTime = 0;
    let wasVisible = false;
    let lead = 0;
    let current = 0;
    let resizeObserver: ResizeObserver | undefined;

    const tick = (now: number) => {
      frame = 0;

      const banner =
        document.querySelector<HTMLElement>("[data-mosaic-banner]");
      const grid = document.querySelector<HTMLElement>("[data-mosaic-grid]");
      if (!banner || !grid) {
        root.style.visibility = "hidden";
        return;
      }

      const vh = window.innerHeight;
      const bannerRect = banner.getBoundingClientRect();
      const gridRect = grid.getBoundingClientRect();

      if (
        bannerRect.width <= 0 ||
        bannerRect.height <= 0 ||
        gridRect.width <= 0 ||
        gridRect.height <= 0
      ) {
        root.style.visibility = "hidden";
        return;
      }

      const startTop = vh * 0.88;
      const endTop = vh * 0.25;
      const target = smoothstep(
        (startTop - bannerRect.top) / (startTop - endTop),
      );

      const visible =
        (bannerRect.bottom > 0 && bannerRect.top < vh) ||
        (gridRect.bottom > 0 && gridRect.top < vh);

      if (!visible) {
        wasVisible = false;
        lead = target;
        current = target;
        lastTime = 0;
        root.style.visibility = "hidden";
        return;
      }

      root.style.visibility = "visible";

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (!wasVisible || reduceMotion) {
        wasVisible = true;
        lead = target;
        current = target;
      }

      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      if (!reduceMotion) {
        const k = 1 - Math.exp(-dt / FOLLOW_TAU);
        lead += (target - lead) * k;
        current += (lead - current) * k;

        if (
          Math.abs(current - target) < SETTLE_EPS &&
          Math.abs(lead - target) < SETTLE_EPS
        ) {
          lead = target;
          current = target;
        }
      }

      const bannerW = bannerRect.width / 12;
      const bannerH = bannerRect.height;
      const gridW = gridRect.width / 4;
      const gridH = gridRect.height / 3;

      for (let i = 0; i < BANNER_TILES.length; i += 1) {
        const tileEl = tileRefs.current[i];
        if (!tileEl) continue;

        // A tiny cascade gives the rearrangement a fluid wave.
        const delay = i * 0.006;
        const p = smoothstep((current - delay) / (1 - delay));

        const gridIndex = GRID_INDEX_BY_BANNER[i];
        const gridCol = gridIndex % 4;
        const gridRow = Math.floor(gridIndex / 4);

        const width = lerp(bannerW, gridW, p);
        const height = lerp(bannerH, gridH, p);
        const x = lerp(
          bannerRect.left + i * bannerW,
          gridRect.left + gridCol * gridW,
          p,
        );
        const y = lerp(bannerRect.top, gridRect.top + gridRow * gridH, p);

        tileEl.style.left = `${x}px`;
        tileEl.style.top = `${y}px`;
        tileEl.style.width = `${width}px`;
        tileEl.style.height = `${height}px`;

        const from = BANNER_COLORS[i];
        const to = GRID_COLORS[i];
        tileEl.style.backgroundColor = `rgb(${Math.round(
          lerp(from[0], to[0], p),
        )}, ${Math.round(lerp(from[1], to[1], p))}, ${Math.round(
          lerp(from[2], to[2], p),
        )})`;

        const fade = smoothstep((p - 0.3) / 0.4);
        const layers = tileEl.children;
        const bannerLayer = layers[0] as HTMLElement | undefined;
        const gridLayer = layers[1] as HTMLElement | undefined;
        if (bannerLayer) bannerLayer.style.opacity = String(1 - fade);
        if (gridLayer) gridLayer.style.opacity = String(fade);
      }

      const stillMoving =
        !reduceMotion &&
        (Math.abs(current - target) >= SETTLE_EPS ||
          Math.abs(lead - target) >= SETTLE_EPS);

      if (stillMoving) {
        frame = window.requestAnimationFrame(tick);
      } else {
        lastTime = 0;
      }
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(schedule);
      resizeObserver.observe(document.body);
    }

    schedule();

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-mosaic-morph
      className="pointer-events-none fixed inset-0 z-[35] overflow-hidden"
      style={{ visibility: "hidden" }}
    >
      {BANNER_TILES.map((tile, index) => {
        const gridTile = GRID_TILES[GRID_INDEX_BY_BANNER[index]];
        return (
          <div
            key={`${tile.color}-${tile.glyph}-${index}`}
            ref={(el) => {
              tileRefs.current[index] = el;
            }}
            className="absolute left-0 top-0 flex items-center justify-center"
            style={{ backgroundColor: tile.color, color: BRAND.squid }}
          >
            <span className="absolute inset-0 flex items-center justify-center">
              <Glyph name={tile.glyph} className="h-[68%] w-[68%]" />
            </span>
            <span className="absolute inset-0 flex items-center justify-center opacity-0">
              <Glyph name={gridTile.glyph} className="h-[68%] w-[68%]" />
            </span>
          </div>
        );
      })}
    </div>
  );
}
