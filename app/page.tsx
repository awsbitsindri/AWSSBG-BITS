"use client";

import { useEffect, useRef, useState } from "react";
import Footer from "./components/Footer";
import HomeSections from "./components/HomeSections";
import Navigation from "./components/Navigation";
import { BRAND, Mosaic } from "./components/PixelArt";

const CELL_SIZE = 60;

const TOKENS = [
  { key: "aws", label: "AWS", mass: 1.15, accent: BRAND.blue },
  { key: "sbg", label: "SBG", mass: 1.0, accent: BRAND.pink },
  { key: "bits", label: "BITS", mass: 1.25, accent: BRAND.orange },
] as const;

type Cell = { row: number; col: number } | null;

type Body = {
  width: number;
  mass: number;
  x: number;
  vx: number;
  restX: number;
  holdX: number;
  startX: number;
};

type Phase = "entering" | "holding" | "incoming" | "physics" | "settled";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export default function Home() {
  const [activeCell, setActiveCell] = useState<Cell>(null);
  const [introDone, setIntroDone] = useState(false);
  const screenRef = useRef<HTMLElement>(null);
  const tokenRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const screen = screenRef.current;
    if (!screen) return;

    const tokenEls: HTMLDivElement[] = [];
    for (let i = 0; i < TOKENS.length; i += 1) {
      const el = tokenRefs.current[i];
      if (!el) return;
      tokenEls.push(el);
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ENTER_DURATION = 1.1; // seconds
    const HOLD_DURATION = 0.24; // seconds
    const OMEGA = 9.5; // spring frequency (rad/s)
    const ZETA = 0.2; // damping ratio
    const RESTITUTION = 0.62;

    let bodies: Body[] = [];
    let screenWidth = 0;
    let entrySpeed = 600;
    let phase: Phase = "settled";
    let phaseTime = 0;
    let settleTime = 0;
    let lastTime = 0;
    let lastWidth = -1;
    let rafId = 0;
    let started = false;
    let cancelled = false;

    const renderTokens = () => {
      bodies.forEach((body, index) => {
        const el = tokenEls[index];
        el.style.opacity = "1";
        el.style.transform = `translate3d(${body.x.toFixed(2)}px, -50%, 0)`;
      });
    };

    const resolvePair = (left: Body, right: Body) => {
      const overlap = left.x + left.width - right.x;
      if (overlap <= 0) return false;

      const invLeft = 1 / left.mass;
      const invRight = 1 / right.mass;
      const invSum = invLeft + invRight;

      // Separate the blocks so they never visibly pass through each other.
      left.x -= overlap * (invLeft / invSum);
      right.x += overlap * (invRight / invSum);

      const closingSpeed = left.vx - right.vx;
      if (closingSpeed <= 0) return false;

      const impulse = ((1 + RESTITUTION) * closingSpeed) / invSum;
      left.vx -= impulse * invLeft;
      right.vx += impulse * invRight;
      return true;
    };

    const stepPhysics = (dt: number) => {
      // Small fixed-ish sub-steps keep the collision chain stable even on
      // slower frames.
      const steps = clamp(Math.ceil(dt / (1 / 240)), 1, 12);
      const step = dt / steps;

      for (let s = 0; s < steps; s += 1) {
        for (const body of bodies) {
          const acceleration =
            -OMEGA * OMEGA * (body.x - body.restX) -
            2 * ZETA * OMEGA * body.vx;
          body.vx += acceleration * step;
          body.x += body.vx * step;
        }

        for (const body of bodies) {
          if (body.x < 0) {
            body.x = 0;
            if (body.vx < 0) body.vx = -body.vx * 0.35;
          } else if (body.x + body.width > screenWidth) {
            body.x = screenWidth - body.width;
            if (body.vx > 0) body.vx = -body.vx * 0.35;
          }
        }

        for (let iteration = 0; iteration < 3; iteration += 1) {
          resolvePair(bodies[0], bodies[1]); // AWS <-> SBG
          resolvePair(bodies[1], bodies[2]); // SBG <-> BITS
        }
      }
    };

    const frame = (now: number) => {
      const delta = lastTime ? (now - lastTime) / 1000 : 0;
      lastTime = now;
      const dt = Math.min(Math.max(delta, 0), 1 / 30);
      phaseTime += dt;

      if (phase === "entering") {
        const progress = clamp(phaseTime / ENTER_DURATION, 0, 1);
        const eased = easeOutCubic(progress);

        bodies[0].x =
          bodies[0].startX + (bodies[0].holdX - bodies[0].startX) * eased;
        bodies[1].x =
          bodies[1].startX + (bodies[1].holdX - bodies[1].startX) * eased;
        renderTokens();

        if (progress >= 1) {
          phase = "holding";
          phaseTime = 0;
        }
      } else if (phase === "holding") {
        renderTokens();
        if (phaseTime >= HOLD_DURATION) {
          phase = "incoming";
          phaseTime = 0;
          bodies[2].vx = -entrySpeed;
        }
      } else if (phase === "incoming") {
        const bits = bodies[2];
        bits.x += bits.vx * dt;

        const contactX = bodies[1].x + bodies[1].width;
        if (bits.x <= contactX) {
          bits.x = contactX - 0.01;
          resolvePair(bodies[1], bodies[2]);
          phase = "physics";
          phaseTime = 0;
          settleTime = 0;
        }
        renderTokens();
      } else if (phase === "physics") {
        stepPhysics(dt);
        renderTokens();

        const maxSpeed = Math.max(
          ...bodies.map((body) => Math.abs(body.vx)),
        );
        const maxOffset = Math.max(
          ...bodies.map((body) => Math.abs(body.x - body.restX)),
        );

        if (maxSpeed < 2 && maxOffset < 1.2) {
          settleTime += dt;
        } else {
          settleTime = 0;
        }

        if (settleTime >= 0.2) {
          for (const body of bodies) {
            body.x = body.restX;
            body.vx = 0;
          }
          renderTokens();
          phase = "settled";
          rafId = 0;
          setIntroDone(true);
          return;
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    const measureAndReset = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }

      const width = screen.clientWidth;
      if (width <= 0) return;

      screenWidth = width;
      lastWidth = width;

      const widths = tokenEls.map((el) => el.getBoundingClientRect().width);
      const gap = clamp(width * 0.026, 12, 28);
      const totalWidth =
        widths.reduce((sum, tokenWidth) => sum + tokenWidth, 0) + gap * 2;
      const restLeft = (width - totalWidth) / 2;

      const rest = [
        restLeft,
        restLeft + widths[0] + gap,
        restLeft + widths[0] + gap + widths[1] + gap,
      ];

      const holdGap = Math.max(gap * 2, 22);
      const holdLeft = (width - (widths[0] + widths[1] + holdGap)) / 2;
      const hold = [holdLeft, holdLeft + widths[0] + holdGap, 0];

      const starts = [
        -widths[0] - 24,
        width + 24,
        width + widths[2] + 24,
      ];

      bodies = TOKENS.map((token, index) => ({
        width: widths[index],
        mass: token.mass,
        x: starts[index],
        vx: 0,
        restX: rest[index],
        holdX: hold[index],
        startX: starts[index],
      }));

      entrySpeed = clamp(width * 0.85, 520, 820);
      phase = "entering";
      phaseTime = 0;
      settleTime = 0;
      lastTime = 0;
      renderTokens();

      if (reducedMotion) {
        for (const body of bodies) {
          body.x = body.restX;
          body.vx = 0;
        }
        phase = "settled";
        renderTokens();
        setIntroDone(true);
        return;
      }

      lastTime = performance.now();
      rafId = requestAnimationFrame(frame);
    };

    const startOnce = () => {
      if (started || cancelled) return;
      started = true;
      measureAndReset();
    };

    const fallbackTimer = window.setTimeout(startOnce, 700);
    if ("fonts" in document) {
      document.fonts.ready.then(startOnce).catch(startOnce);
    } else {
      startOnce();
    }

    const onResize = () => {
      if (!started || cancelled) return;
      if (Math.abs(screen.clientWidth - lastWidth) > 0.5) {
        measureAndReset();
      }
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("resize", onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <Navigation />
      <main>
        <section
          id="top"
          ref={screenRef}
          className="relative min-h-screen w-full overflow-hidden bg-paper bg-blueprint"
          onPointerMove={(event) => {
            if (!introDone) return;
            const rect = event.currentTarget.getBoundingClientRect();
            const col = Math.floor((event.clientX - rect.left) / CELL_SIZE);
            const row = Math.floor((event.clientY - rect.top) / CELL_SIZE);

            setActiveCell((prev) =>
              prev && prev.row === row && prev.col === col ? prev : { row, col },
            );
          }}
          onPointerLeave={() => setActiveCell(null)}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-16 z-0 p-4 sm:right-6 sm:top-24 lg:right-16 lg:top-28"
          >
            <Mosaic variant="hero" className="w-28 sm:w-40 lg:w-52" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-28 left-0 z-0 hidden xl:block"
          >
            <div className="grid grid-cols-3">
              {[
                BRAND.violet,
                BRAND.sun,
                BRAND.blue,
                BRAND.pink,
                BRAND.lime,
                BRAND.orange,
              ].map((color, index) => (
                <span
                  key={`${color}-${index}`}
                  className="h-5 w-5"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {introDone && activeCell && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-0 border border-[#0578ff]"
              style={{
                left: activeCell.col * CELL_SIZE,
                top: activeCell.row * CELL_SIZE,
                width: CELL_SIZE,
                height: CELL_SIZE,
                backgroundColor: "rgba(5, 120, 255, 0.14)",
              }}
            />
          )}

          {TOKENS.map((token, index) => (
            <div
              key={token.key}
              ref={(el) => {
                tokenRefs.current[index] = el;
              }}
              className="pointer-events-none absolute left-0 top-1/2 z-10 select-none whitespace-nowrap font-mono text-[clamp(2.5rem,7.6vw,7rem)] font-black uppercase leading-none tracking-[-0.07em] text-ink opacity-0 will-change-transform"
              style={{ textShadow: `0.045em 0.045em 0 ${token.accent}` }}
            >
              {token.label}
            </div>
          ))}

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-4 pb-7 sm:px-6 lg:px-8">
            <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6">
              <div>
                <span className="label-tag">AWS Student Builder Group</span>
                <p className="mt-3 max-w-sm font-mono text-[11px] uppercase leading-5 tracking-[0.12em] text-muted">
                  BIT Sindri · Learn cloud. Build useful things. Grow builders.
                </p>
              </div>
              <a
                href="#about"
                className="pointer-events-auto hidden items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink underline decoration-2 underline-offset-4 transition-colors hover:text-[#0578ff] sm:inline-flex"
              >
                Scroll to explore
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        <HomeSections />
      </main>
      <Footer />
    </>
  );
}
