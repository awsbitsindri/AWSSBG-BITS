"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { BRAND, Glyph, GlyphTile, Mosaic } from "./PixelArt";
import { EVENTS, type CommunityEvent } from "./events";

function FlagshipCard({ event }: { event: CommunityEvent }) {
  const internal = event.href.startsWith("/");

  const content = (
    <>
      <div aria-hidden="true" className="scd-grid absolute inset-0" />
      <div aria-hidden="true" className="scd-glow absolute -right-24 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full" />

      <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-10 lg:p-10 xl:p-12">
        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="label-tag bg-sun text-squid">
              {event.tag}
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sun" />
              </span>
              {event.date}
            </span>
          </div>

          <h3 className="mt-6 max-w-2xl font-mono text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-5xl xl:text-6xl">
            AWS Student
            <br className="hidden sm:block" /> Community Day
          </h3>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/70">
            {event.description}
          </p>

          <dl className="mt-7 grid max-w-xl grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
            <div className="bg-squid/85 px-4 py-3">
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                Date
              </dt>
              <dd className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-white">
                {event.date}
              </dd>
            </div>
            <div className="bg-squid/85 px-4 py-3">
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                Venue
              </dt>
              <dd className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-white">
                BIT Sindri, Dhanbad
              </dd>
            </div>
            <div className="bg-squid/85 px-4 py-3">
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                Format
              </dt>
              <dd className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-white">
                {event.mode}
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative z-10 flex min-h-[280px] items-center justify-center sm:min-h-[340px]">
          <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
            <span
              aria-hidden="true"
              className="scd-ring absolute inset-0 rounded-full border border-dashed border-white/20"
            />
            <span
              aria-hidden="true"
              className="scd-ring-inner absolute inset-10 rounded-full border border-white/10"
            />
            <span aria-hidden="true" className="scd-spin absolute inset-0">
              <GlyphTile
                color={BRAND.blue}
                glyph="bolt"
                size="sm"
                className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
              />
              <GlyphTile
                color={BRAND.lime}
                glyph="dots"
                size="sm"
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2"
              />
              <GlyphTile
                color={BRAND.pink}
                glyph="play"
                size="sm"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2"
              />
              <GlyphTile
                color={BRAND.violet}
                glyph="check"
                size="sm"
                className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2"
              />
            </span>

            <span
              className="scd-float relative inline-flex h-28 w-28 items-center justify-center shadow-[0_0_70px_rgba(255,216,99,0.35)] sm:h-36 sm:w-36"
              style={{ backgroundColor: event.color, color: BRAND.squid }}
            >
              <Glyph name={event.glyph} className="h-[68%] w-[68%]" />
            </span>

            <Mosaic
              variant="compact"
              className="absolute -bottom-3 -right-6 w-20 sm:w-24"
            />
          </div>
        </div>
      </div>

    </>
  );

  const className =
    "group relative block overflow-hidden border border-white/15 bg-squid text-white transition-colors duration-300 hover:border-sun/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0578ff]";

  if (internal) {
    return (
      <Link href={event.href} data-event-card className={className}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={event.href}
      target="_blank"
      rel="noreferrer"
      data-event-card
      className={className}
    >
      {content}
    </a>
  );
}

function EventCard({ event }: { event: CommunityEvent }) {
  return (
    <a
      href={event.href}
      target="_blank"
      rel="noreferrer"
      data-event-card
      aria-label={`View ${event.title} on Meetup (opens in a new tab)`}
      className="group relative flex h-full cursor-pointer flex-col border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:bg-surface-2"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
        style={{ backgroundColor: event.color }}
      />
      <div className="relative aspect-video overflow-hidden border-b border-line bg-line">
        {event.image && (
          <Image
            src={event.image}
            alt={`${event.title} event poster`}
            fill
            sizes="(min-width: 1280px) 320px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
        <span className="label-tag absolute left-3 top-3">{event.tag}</span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start gap-3">
          <GlyphTile
            color={event.color}
            glyph={event.glyph}
            size="sm"
            className="transition-transform duration-200 group-hover:-rotate-3"
          />
          <div className="min-w-0">
            <time
              dateTime={event.dateTime || undefined}
              className="block font-mono text-[11px] font-semibold uppercase leading-5 tracking-[0.12em] text-ink"
            >
              {event.date}
            </time>
            <p className="font-mono text-[11px] uppercase leading-5 tracking-[0.12em] text-muted">
              {event.time} · {event.mode}
            </p>
          </div>
        </div>

        <h3 className="mt-4 font-mono text-xl font-semibold leading-tight tracking-[-0.035em] transition-colors group-hover:text-[#0578ff]">
          {event.title}
        </h3>
        <p className="mt-2 inline-flex items-center gap-2 text-sm leading-6 text-muted">
          <span
            className="h-2 w-2 shrink-0"
            style={{ backgroundColor: event.color }}
            aria-hidden="true"
          />
          {event.location}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {event.attendees} attendees
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}

export default function EventsShowcase() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cards = Array.from(
      root.querySelectorAll<HTMLElement>("[data-event-card]"),
    );
    if (cards.length === 0) return;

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

        cards.forEach((card, index) => {
          card.animate(
            [
              { opacity: 0, transform: "translateY(18px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 700,
              delay: index * 80,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "backwards",
            },
          );
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const flagship = EVENTS.find((event) => event.featured);
  const regular = EVENTS.filter((event) => !event.featured);

  return (
    <div ref={rootRef} className="mt-8">
      {flagship && <FlagshipCard event={flagship} />}
      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {regular.map((event) => (
          <EventCard key={event.title} event={event} />
        ))}
      </div>
    </div>
  );
}
