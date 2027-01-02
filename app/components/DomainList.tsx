"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { GlyphTile } from "./PixelArt";
import { DOMAINS } from "./domains";

function ArrowUpRight({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="square"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

export default function DomainList({
  linkHref,
}: {
  linkHref?: string;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const hasLink = Boolean(linkHref);

  const rowLayout = hasLink
    ? "grid-cols-[1.75rem_2.5rem_minmax(0,1fr)_auto] sm:grid-cols-[2.25rem_2.5rem_minmax(0,1fr)_14rem_auto]"
    : "grid-cols-[1.75rem_2.5rem_minmax(0,1fr)] sm:grid-cols-[2.25rem_2.5rem_minmax(0,1fr)_14rem]";
  const headerLayout = "sm:grid-cols-[2.25rem_2.5rem_minmax(0,1fr)_14rem]";
  const rowClassName = `group relative isolate grid ${rowLayout} items-center gap-x-3 gap-y-1 overflow-hidden px-1 py-4 transition-colors sm:gap-x-4 sm:px-2`;

  useEffect(() => {
    const root = listRef.current;
    if (!root) return;

    const rows = Array.from(
      root.querySelectorAll<HTMLElement>("[data-domain-row]"),
    );
    if (rows.length === 0) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion || typeof IntersectionObserver === "undefined") return;

    let played = false;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry?.isIntersecting || played) return;

        played = true;
        observer.disconnect();

        rows.forEach((row, index) => {
          row.animate(
            [
              { opacity: 0, transform: "translateY(14px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 620,
              delay: index * 55,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "backwards",
            },
          );
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={listRef}
      data-pixel-grid-ignore
      className="mt-10 bg-paper lg:mt-12"
    >
      <div
        aria-hidden="true"
        className={`hidden items-center gap-x-4 border-y border-line px-2 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted sm:grid ${headerLayout}`}
      >
        <span>No.</span>
        <span className="col-start-3">Domain</span>
        <span className="col-start-4 text-right">Focus</span>
      </div>

      <ol className="border-y border-line sm:border-t-0">
        {DOMAINS.map((domain) => {
          const content = (
            <>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                style={{
                  background: `linear-gradient(90deg, color-mix(in srgb, ${domain.color} 16%, transparent), transparent 64%)`,
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 z-10 h-full w-0.5 origin-center scale-y-0 transition-transform duration-300 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100"
                style={{ backgroundColor: domain.color }}
              />

              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted transition-colors duration-300 group-hover:text-ink">
                {domain.number}
              </span>

              <span className="col-start-2 row-span-2 row-start-1 self-center sm:row-span-1">
                <GlyphTile
                  color={domain.color}
                  glyph={domain.glyph}
                  glyphColor={domain.glyphColor}
                  size="sm"
                  className="transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-105"
                />
              </span>

              <span className="col-start-3 row-start-1 flex min-w-0 items-center">
                <span className="truncate font-mono text-base font-semibold tracking-[-0.03em] transition-transform duration-300 ease-out group-hover:translate-x-1 sm:text-lg">
                  {domain.role}
                </span>
              </span>

              <span className="col-start-3 row-start-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted transition-colors duration-300 group-hover:text-ink/80 sm:col-start-4 sm:row-start-1 sm:text-right">
                {domain.tag}
              </span>

              {hasLink && (
                <ArrowUpRight className="col-start-4 row-span-2 row-start-1 h-3.5 w-3.5 shrink-0 self-center text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink sm:col-start-5 sm:row-span-1" />
              )}
            </>
          );

          return (
            <li
              key={domain.role}
              data-domain-row
              className="border-b border-line last:border-b-0"
            >
              {linkHref ? (
                <Link
                  href={linkHref}
                  className={`${rowClassName} hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0578ff]`}
                >
                  {content}
                </Link>
              ) : (
                <div className={rowClassName}>{content}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
