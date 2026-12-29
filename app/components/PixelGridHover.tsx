"use client";

import { useEffect, useRef, useState } from "react";
import { HOVER_PALETTE } from "./PixelArt";

const CELL_SIZE = 60;
const HOLD_MS = 550;
const FADE_MS = 650;

type PixelCell = {
  row: number;
  col: number;
  color: string;
};

type CellRecord = PixelCell & {
  key: string;
  leaving: boolean;
  holdTimer?: number;
  removeTimer?: number;
};

type VisibleCell = PixelCell & {
  key: string;
  leaving: boolean;
};

function withAlpha(hex: string, alpha: number) {
  const value = Number.parseInt(hex.replace("#", ""), 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function PixelGridHover() {
  const [cells, setCells] = useState<VisibleCell[]>([]);
  const cellsRef = useRef<Map<string, CellRecord>>(new Map());
  const currentKeyRef = useRef<string | null>(null);

  useEffect(() => {
    const map = cellsRef.current;

    const sync = () => {
      setCells(
        [...map.values()].map((cell) => ({
          key: cell.key,
          row: cell.row,
          col: cell.col,
          color: cell.color,
          leaving: cell.leaving,
        })),
      );
    };

    const clearTimers = (cell: CellRecord) => {
      if (cell.holdTimer) window.clearTimeout(cell.holdTimer);
      if (cell.removeTimer) window.clearTimeout(cell.removeTimer);
      cell.holdTimer = undefined;
      cell.removeTimer = undefined;
    };

    const scheduleFade = (key: string) => {
      const cell = map.get(key);
      if (!cell || cell.leaving) return;
      clearTimers(cell);
      cell.holdTimer = window.setTimeout(() => {
        const current = map.get(key);
        if (!current) return;
        current.leaving = true;
        sync();
        current.removeTimer = window.setTimeout(() => {
          map.delete(key);
          sync();
        }, FADE_MS);
      }, HOLD_MS);
    };

    const pickColor = (row: number, col: number) => {
      const blocked = new Set<string>();
      for (let dr = -1; dr <= 1; dr += 1) {
        for (let dc = -1; dc <= 1; dc += 1) {
          if (dr === 0 && dc === 0) continue;
          const neighbor = map.get(`${row + dr}:${col + dc}`);
          if (neighbor) blocked.add(neighbor.color);
        }
      }
      const options = HOVER_PALETTE.filter((color) => !blocked.has(color));
      const pool = options.length > 0 ? options : HOVER_PALETTE;
      return pool[Math.floor(Math.random() * pool.length)];
    };

    const activateCell = (key: string, row: number, col: number) => {
      const existing = map.get(key);
      if (existing) {
        clearTimers(existing);
        const wasLeaving = existing.leaving;
        existing.leaving = false;
        currentKeyRef.current = key;
        if (wasLeaving) sync();
        return;
      }

      const record: CellRecord = {
        key,
        row,
        col,
        color: pickColor(row, col),
        leaving: false,
      };
      map.set(key, record);
      currentKeyRef.current = key;
      sync();
    };

    const releaseCurrent = () => {
      const previous = currentKeyRef.current;
      if (!previous) return;
      currentKeyRef.current = null;
      scheduleFade(previous);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" && event.buttons === 0) return;
      const blockedRects = ["header nav", "#mobile-menu"]
        .map((selector) => document.querySelector(selector)?.getBoundingClientRect())
        .filter((rect): rect is DOMRect => Boolean(rect));
      const insideNavbar = blockedRects.some(
        (rect) =>
          event.clientX >= rect.left - 8 &&
          event.clientX <= rect.right + 8 &&
          event.clientY >= rect.top - 8 &&
          event.clientY <= rect.bottom + 8,
      );
      if (insideNavbar) {
        releaseCurrent();
        return;
      }
      const col = Math.floor(event.clientX / CELL_SIZE);
      const row = Math.floor((event.clientY + window.scrollY) / CELL_SIZE);
      const key = `${row}:${col}`;
      if (key === currentKeyRef.current) return;

      releaseCurrent();
      activateCell(key, row, col);
    };

    const onPointerLeave = () => releaseCurrent();
    const onScroll = () => releaseCurrent();

    map.clear();
    currentKeyRef.current = null;

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
      window.removeEventListener("scroll", onScroll);
      for (const cell of map.values()) clearTimers(cell);
      map.clear();
      currentKeyRef.current = null;
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {cells.map((cell) => (
        <span
          key={cell.key}
          className="absolute"
          style={{
            left: cell.col * CELL_SIZE,
            top: cell.row * CELL_SIZE,
            width: CELL_SIZE,
            height: CELL_SIZE,
            backgroundColor: withAlpha(cell.color, 0.38),
            boxShadow: `inset 0 0 0 1px ${withAlpha(cell.color, 1)}`,
            opacity: cell.leaving ? 0 : 1,
            transition: `opacity ${FADE_MS}ms ease-out`,
          }}
        />
      ))}
    </div>
  );
}
