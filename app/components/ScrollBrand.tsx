"use client";

import { useEffect, useRef } from "react";
import BrandLockup from "./BrandLockup";
import { isLoaderDone, LOADER_DONE_EVENT } from "./loader-state";

const TRAVEL_MIN_WIDTH = 1024;
// Per-stage smoothing time constant (seconds). Two cascaded stages give the
// motion a soft start and a long, silky ease-out.
const FOLLOW_TAU = 0.2;

const SETTLE_CX = 0.35;
const SETTLE_CY = 0.35;
const SETTLE_ANGLE = 0.15;
const SETTLE_SCALE = 0.002;
const SETTLE_COLOR = 0.01;

type Mode = "nav" | "travel" | "footer" | "landed";

type Pose = {
  cx: number;
  cy: number;
  angle: number;
  scale: number;
  color: number;
};

type Scene = {
  target: Pose;
  desired: Mode;
  width: number;
  height: number;
};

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

export default function ScrollBrand() {
  const travelerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const travelerEl = travelerRef.current;
    if (!travelerEl) return;

    const slashEl = travelerEl.querySelector<HTMLElement>("[data-brand-slash]");
    if (slashEl) slashEl.style.transition = "none";

    let frame = 0;
    let active = false;
    let lastTime = 0;
    let actualMode: Mode = "nav";
    let current: Pose | null = null;
    let lead: Pose | null = null;
    let resizeObserver: ResizeObserver | undefined;

    const computeScene = (): Scene | null => {
      const navBrand =
        document.querySelector<HTMLElement>("[data-nav-brand]");
      const footerBrand = document.querySelector<HTMLElement>(
        "[data-footer-brand]",
      );

      const vw = window.innerWidth;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (!navBrand || !footerBrand || vw < TRAVEL_MIN_WIDTH || reduceMotion) {
        return null;
      }

      const vh = window.innerHeight;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - vh,
      );
      const navRect = navBrand.getBoundingClientRect();
      const footerRect = footerBrand.getBoundingClientRect();

      if (
        navRect.width <= 0 ||
        navRect.height <= 0 ||
        footerRect.width <= 0 ||
        footerRect.height <= 0
      ) {
        return null;
      }

      const W = navRect.width;
      const H = navRect.height;

      // 1) Navbar -> left rail, stretched over a generous scroll distance.
      const navStart = 10;
      const navEnd = Math.max(320, vh * 0.45);
      const navProgress = smoothstep(
        (scrollY - navStart) / (navEnd - navStart),
      );

      // 2) Left rail -> footer brand, as the footer rises into view.
      const remainingScroll = Math.max(0, maxScroll - scrollY);
      const footerFinalTop = footerRect.top - remainingScroll;
      const footerStartTop = vh;
      let footerRaw = 0;
      if (footerRect.top < footerStartTop) {
        const span = footerStartTop - footerFinalTop;
        footerRaw = span > 0 ? (footerStartTop - footerRect.top) / span : 1;
      }
      const footerProgress = smoothstep(footerRaw);

      const navCx = navRect.left + W / 2;
      const navCy = navRect.top + H / 2;

      // Park the vertical rail inside the blank left gutter, not on the edge.
      const contentLeft = Math.max((vw - 1280) / 2, 0) + 32;
      const wide = vw >= 1440;
      const sideScale = wide ? 1 : 0.72;
      const railWidth = H * sideScale;
      const gutterGap = wide ? 16 : 6;
      const sideLeft = Math.max(
        wide ? 24 : 6,
        Math.min(wide ? 72 : 24, contentLeft - railWidth - gutterGap),
      );
      const sideCx = sideLeft + railWidth / 2;
      const sideCy = vh * 0.5;

      let cx = lerp(navCx, sideCx, navProgress);
      let cy = lerp(navCy, sideCy, navProgress);
      let angle = lerp(0, 90, navProgress);
      let scale = lerp(1, sideScale, navProgress);

      if (footerProgress > 0) {
        const footerCx = footerRect.left + footerRect.width / 2;
        const footerCy = footerRect.top + footerRect.height / 2;
        const footerScale = footerRect.height / H;

        cx = lerp(cx, footerCx, footerProgress);
        cy = lerp(cy, footerCy, footerProgress);
        angle = lerp(angle, 0, footerProgress);
        scale = lerp(scale, footerScale, footerProgress);
      }

      let desired: Mode;
      if (navProgress <= 0) {
        desired = "nav";
      } else if (footerProgress <= 0) {
        desired = "travel";
      } else if (footerProgress < 1) {
        desired = "footer";
      } else {
        desired = "landed";
      }

      return {
        target: {
          cx,
          cy,
          angle,
          scale,
          color: footerProgress,
        },
        desired,
        width: W,
        height: H,
      };
    };

    const applyScene = (scene: Scene, pose: Pose, mode: Mode) => {
      if (document.documentElement.dataset.brandMode !== mode) {
        document.documentElement.dataset.brandMode = mode;
      }

      const visible = mode === "travel" || mode === "footer";
      travelerEl.style.visibility = visible ? "visible" : "hidden";

      if (visible) {
        const tx = pose.cx - scene.width / 2;
        const ty = pose.cy - scene.height / 2;
        travelerEl.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${pose.angle}deg) scale(${pose.scale})`;
      }

      if (slashEl) {
        // Orange nav slash -> blue footer slash.
        const r = Math.round(lerp(255, 5, pose.color));
        const g = Math.round(lerp(153, 120, pose.color));
        const b = Math.round(lerp(0, 255, pose.color));
        slashEl.style.color = `rgb(${r}, ${g}, ${b})`;
      }
    };

    const tick = (now: number) => {
      frame = 0;
      const scene = computeScene();

      if (!scene) {
        current = null;
        lead = null;
        actualMode = "nav";
        lastTime = 0;
        delete document.documentElement.dataset.brandMode;
        travelerEl.style.visibility = "hidden";
        return;
      }

      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      const { target, desired } = scene;

      if (!current || !lead) {
        current = { ...target };
        lead = { ...target };
        actualMode = desired;
      } else {
        if (actualMode === "landed" && desired !== "landed") {
          actualMode = "footer";
          current = { ...target };
          lead = { ...target };
        }

        if (actualMode === "nav" && desired !== "nav") {
          actualMode = "travel";
        }

        if (
          actualMode === "travel" &&
          (desired === "footer" || desired === "landed")
        ) {
          actualMode = "footer";
        }

        const k = 1 - Math.exp(-dt / FOLLOW_TAU);

        // Stage 1: soft lead toward the scroll target.
        lead.cx += (target.cx - lead.cx) * k;
        lead.cy += (target.cy - lead.cy) * k;
        lead.angle += (target.angle - lead.angle) * k;
        lead.scale += (target.scale - lead.scale) * k;
        lead.color += (target.color - lead.color) * k;

        // Stage 2: rendered pose trails the lead for a gentle S-curve.
        current.cx += (lead.cx - current.cx) * k;
        current.cy += (lead.cy - current.cy) * k;
        current.angle += (lead.angle - current.angle) * k;
        current.scale += (lead.scale - current.scale) * k;
        current.color += (lead.color - current.color) * k;

        const settled =
          Math.abs(current.cx - target.cx) < SETTLE_CX &&
          Math.abs(current.cy - target.cy) < SETTLE_CY &&
          Math.abs(current.angle - target.angle) < SETTLE_ANGLE &&
          Math.abs(current.scale - target.scale) < SETTLE_SCALE &&
          Math.abs(current.color - target.color) < SETTLE_COLOR;

        if (settled) {
          current = { ...target };
          lead = { ...target };
        }

        if (actualMode === "travel" && desired === "nav" && settled) {
          actualMode = "nav";
        } else if (actualMode === "footer") {
          if (desired === "landed" && settled) {
            actualMode = "landed";
          } else if (desired === "travel" && settled) {
            actualMode = "travel";
          } else if (desired === "nav" && settled) {
            actualMode = "nav";
          }
        }
      }

      applyScene(scene, current, actualMode);

      const stillMoving =
        Math.abs(current.cx - target.cx) >= SETTLE_CX ||
        Math.abs(current.cy - target.cy) >= SETTLE_CY ||
        Math.abs(current.angle - target.angle) >= SETTLE_ANGLE ||
        Math.abs(current.scale - target.scale) >= SETTLE_SCALE ||
        Math.abs(current.color - target.color) >= SETTLE_COLOR;

      if (active && stillMoving) {
        frame = window.requestAnimationFrame(tick);
      } else {
        lastTime = 0;
      }
    };

    const schedule = () => {
      if (!active || frame) return;
      frame = window.requestAnimationFrame(tick);
    };

    const activate = () => {
      if (active) return;
      active = true;
      schedule();
    };

    if (isLoaderDone()) {
      activate();
    } else {
      window.addEventListener(LOADER_DONE_EVENT, activate, { once: true });
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(schedule);
      resizeObserver.observe(document.body);
    }

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener(LOADER_DONE_EVENT, activate);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resizeObserver?.disconnect();
      delete document.documentElement.dataset.brandMode;
      travelerEl.style.visibility = "hidden";
    };
  }, []);

  return (
    <div
      ref={travelerRef}
      aria-hidden="true"
      data-scroll-brand
      className="pointer-events-none fixed left-0 top-0 z-[45] flex select-none will-change-transform"
      style={{ visibility: "hidden" }}
    >
      <BrandLockup slashColor="#ff9900" />
    </div>
  );
}
