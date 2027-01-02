"use client";

import { useEffect, useRef } from "react";
import TeamCard from "./TeamCard";
import { TEAM_MEMBERS } from "./team";

// Positions on a unit sphere, ordered to match TEAM_MEMBERS. The first member
// starts at the front centre, four flank them on the front arc, and four sit
// around the back to keep the sphere balanced as it spins.
const RAW_POINTS = [
  [0, 0, 1],
  [-0.72, -0.56, 0.41],
  [0.72, -0.56, 0.41],
  [-0.72, 0.56, 0.41],
  [0.72, 0.56, 0.41],
  [0, -0.56, -0.83],
  [0.87, 0, -0.5],
  [0, 0.56, -0.83],
  [-0.87, 0, -0.5],
] as const;

const SPHERE_POINTS = RAW_POINTS.map(([x, y, z]) => {
  const length = Math.hypot(x, y, z) || 1;
  return [x / length, y / length, z / length] as const;
});

// Gentle idle spin, in radians per second.
const AUTO_SPEED = 0.1;
// Pointer travel to rotation, in radians per pixel.
const DRAG_YAW = 0.006;
const DRAG_PITCH = 0.006;
const INERTIA_DECAY = 2.8;
const DRAG_THRESHOLD = 6;
const KEY_STEP = 0.45;

type Quaternion = [number, number, number, number];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function clamp01(value: number) {
  return clamp(value, 0, 1);
}

function smoothstep(value: number) {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
}

function multiplyQuaternions(a: Quaternion, b: Quaternion): Quaternion {
  const [ax, ay, az, aw] = a;
  const [bx, by, bz, bw] = b;

  return [
    aw * bx + ax * bw + ay * bz - az * by,
    aw * by - ax * bz + ay * bw + az * bx,
    aw * bz + ax * by - ay * bx + az * bw,
    aw * bw - ax * bx - ay * by - az * bz,
  ];
}

function normalizeQuaternion(q: Quaternion): Quaternion {
  const length = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
  return [q[0] / length, q[1] / length, q[2] / length, q[3] / length];
}

// Premultiply so pointer drags always rotate around screen axes, no matter
// which way the sphere has already been turned.
function rotateOnAxis(
  q: Quaternion,
  axisX: number,
  axisY: number,
  axisZ: number,
  angle: number,
): Quaternion {
  const half = angle / 2;
  const sin = Math.sin(half);
  const delta: Quaternion = [
    axisX * sin,
    axisY * sin,
    axisZ * sin,
    Math.cos(half),
  ];
  return normalizeQuaternion(multiplyQuaternions(delta, q));
}

function rotateAroundY(q: Quaternion, angle: number) {
  return rotateOnAxis(q, 0, 1, 0, angle);
}

function rotateAroundX(q: Quaternion, angle: number) {
  return rotateOnAxis(q, 1, 0, 0, angle);
}

export default function TeamSphere() {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const items = Array.from(
      list.querySelectorAll<HTMLElement>(".team-sphere-item"),
    );
    if (items.length === 0) return;

    const media = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    );

    let frame = 0;
    let lastTime = 0;
    let active = false;
    let inView = true;
    let hoverPaused = false;
    let focusPaused = false;

    let orientation: Quaternion = [0, 0, 0, 1];
    let yawVelocity = 0;
    let pitchVelocity = 0;

    let pointerId: number | null = null;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let lastPointerTime = 0;
    let suppressClick = false;
    let suppressTimer = 0;

    const clearInlineStyles = () => {
      for (const item of items) {
        item.style.removeProperty("transform");
        item.style.removeProperty("opacity");
        item.style.removeProperty("z-index");
        item.style.removeProperty("visibility");
        item.style.removeProperty("pointer-events");
        item.removeAttribute("inert");
      }
    };

    const apply = () => {
      if (!active) return;

      const width = list.clientWidth;
      const height = list.clientHeight;
      if (width <= 0 || height <= 0) return;

      const radius = clamp(
        Math.min(width * 0.27, height * 0.33),
        190,
        300,
      );
      const camera = radius * 6.2;

      const [qx, qy, qz, qw] = orientation;
      const xx = qx * qx;
      const yy = qy * qy;
      const zz = qz * qz;
      const xy = qx * qy;
      const xz = qx * qz;
      const yz = qy * qz;
      const wx = qw * qx;
      const wy = qw * qy;
      const wz = qw * qz;

      const m00 = 1 - 2 * (yy + zz);
      const m01 = 2 * (xy - wz);
      const m02 = 2 * (xz + wy);
      const m10 = 2 * (xy + wz);
      const m11 = 1 - 2 * (xx + zz);
      const m12 = 2 * (yz - wx);
      const m20 = 2 * (xz - wy);
      const m21 = 2 * (yz + wx);
      const m22 = 1 - 2 * (xx + yy);

      for (let i = 0; i < items.length; i += 1) {
        const item = items[i];
        const [px, py, pz] = SPHERE_POINTS[i % SPHERE_POINTS.length];

        const x1 = m00 * px + m01 * py + m02 * pz;
        const y2 = m10 * px + m11 * py + m12 * pz;
        const z2 = m20 * px + m21 * py + m22 * pz;

        const depth = clamp(z2, -1, 1);
        const z = depth * radius;
        const scale = camera / (camera - z);
        const x = x1 * radius * scale;
        const y = y2 * radius * scale;

        const proximity = smoothstep((depth + 0.55) / 0.75);
        const opacity = 0.06 + 0.94 * proximity;
        const interactive = depth > -0.05 && opacity > 0.6;

        item.style.transform = `translate(-50%, -50%) translate(${x.toFixed(
          2,
        )}px, ${y.toFixed(2)}px) scale(${scale.toFixed(4)})`;
        item.style.opacity = opacity.toFixed(3);
        item.style.zIndex = String(Math.round((depth + 1) * 100) + 100);
        item.style.pointerEvents = interactive ? "" : "none";

        if (interactive) {
          item.removeAttribute("inert");
        } else {
          item.setAttribute("inert", "");
        }
      }
    };

    const schedule = () => {
      if (frame || !active || !inView) return;
      frame = window.requestAnimationFrame(tick);
    };

    const tick = (now: number) => {
      frame = 0;
      if (!active || !inView) {
        lastTime = 0;
        return;
      }

      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      if (!dragging) {
        const paused = hoverPaused || focusPaused;

        if (!paused) {
          orientation = rotateAroundY(orientation, AUTO_SPEED * dt);
        }

        if (yawVelocity !== 0) {
          orientation = rotateAroundY(orientation, yawVelocity * dt);
        }
        if (pitchVelocity !== 0) {
          orientation = rotateAroundX(orientation, pitchVelocity * dt);
        }

        const decay = Math.exp(-dt * INERTIA_DECAY);
        yawVelocity =
          Math.abs(yawVelocity) < 0.002 ? 0 : yawVelocity * decay;
        pitchVelocity =
          Math.abs(pitchVelocity) < 0.002 ? 0 : pitchVelocity * decay;
      }

      apply();

      const stillMoving =
        dragging ||
        !(hoverPaused || focusPaused) ||
        yawVelocity !== 0 ||
        pitchVelocity !== 0;

      if (stillMoving) {
        schedule();
      } else {
        lastTime = 0;
      }
    };

    const stop = () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      lastTime = 0;
    };

    const resetView = () => {
      stop();
      delete list.dataset.ready;
      delete list.dataset.dragging;
      list.removeAttribute("tabindex");
      clearInlineStyles();
    };

    const activate = () => {
      active = true;
      list.dataset.ready = "true";
      list.setAttribute("tabindex", "0");
      apply();
      schedule();
    };

    const syncMedia = () => {
      if (media.matches) {
        activate();
        return;
      }

      active = false;
      dragging = false;
      pointerId = null;
      hoverPaused = false;
      focusPaused = false;
      yawVelocity = 0;
      pitchVelocity = 0;
      resetView();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!active || pointerId !== null) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;

      pointerId = event.pointerId;
      dragging = false;
      startX = event.clientX;
      startY = event.clientY;
      lastX = event.clientX;
      lastY = event.clientY;
      lastPointerTime = event.timeStamp;
      yawVelocity = 0;
      pitchVelocity = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;

      if (!dragging) {
        const distance = Math.hypot(
          event.clientX - startX,
          event.clientY - startY,
        );
        if (distance < DRAG_THRESHOLD) return;

        dragging = true;
        lastX = event.clientX;
        lastY = event.clientY;
        lastPointerTime = event.timeStamp;
        list.dataset.dragging = "true";
        try {
          list.setPointerCapture(event.pointerId);
        } catch {
          // Pointer capture is unavailable on some embedded browsers.
        }
      }

      event.preventDefault();

      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      const elapsed = Math.max(0.008, (event.timeStamp - lastPointerTime) / 1000);

      const yawDelta = dx * DRAG_YAW;
      const pitchDelta = -dy * DRAG_PITCH;

      orientation = rotateAroundY(orientation, yawDelta);
      orientation = rotateAroundX(orientation, pitchDelta);

      yawVelocity = clamp(yawDelta / elapsed, -8, 8);
      pitchVelocity = clamp(pitchDelta / elapsed, -8, 8);

      lastX = event.clientX;
      lastY = event.clientY;
      lastPointerTime = event.timeStamp;
      apply();
      schedule();
    };

    const finishPointer = (event: PointerEvent, cancelled: boolean) => {
      if (event.pointerId !== pointerId) return;

      const wasDragging = dragging;
      pointerId = null;
      dragging = false;
      delete list.dataset.dragging;

      if (cancelled || !wasDragging) {
        yawVelocity = 0;
        pitchVelocity = 0;
      } else {
        suppressClick = true;
        window.clearTimeout(suppressTimer);
        suppressTimer = window.setTimeout(() => {
          suppressClick = false;
        }, 0);
      }

      try {
        if (list.hasPointerCapture(event.pointerId)) {
          list.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore capture release failures.
      }

      schedule();
    };

    const onPointerUp = (event: PointerEvent) => finishPointer(event, false);
    const onPointerCancel = (event: PointerEvent) => finishPointer(event, true);

    const onClickCapture = (event: MouseEvent) => {
      if (!suppressClick) return;
      suppressClick = false;
      event.preventDefault();
      event.stopPropagation();
    };

    const onPointerEnter = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      hoverPaused = true;
      schedule();
    };

    const onPointerLeave = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      hoverPaused = false;
      schedule();
    };

    const onFocusIn = () => {
      // Pointer focus should not keep the idle spin paused after the pointer
      // leaves; keyboard focus should.
      if (pointerId !== null) return;
      focusPaused = true;
      schedule();
    };

    const onFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (next && list.contains(next)) return;
      focusPaused = false;
      schedule();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!active || event.target !== list) return;
      if (
        event.key !== "ArrowLeft" &&
        event.key !== "ArrowRight" &&
        event.key !== "ArrowUp" &&
        event.key !== "ArrowDown"
      ) {
        return;
      }

      event.preventDefault();
      if (event.key === "ArrowLeft") {
        orientation = rotateAroundY(orientation, -KEY_STEP);
      } else if (event.key === "ArrowRight") {
        orientation = rotateAroundY(orientation, KEY_STEP);
      } else if (event.key === "ArrowUp") {
        orientation = rotateAroundX(orientation, -KEY_STEP);
      } else {
        orientation = rotateAroundX(orientation, KEY_STEP);
      }
      yawVelocity = 0;
      pitchVelocity = 0;
      apply();
      schedule();
    };

    const onResize = () => {
      if (!active) return;
      apply();
      schedule();
    };

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(list);
    }

    let intersectionObserver: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1];
          inView = entry ? entry.isIntersecting : true;
          if (inView) {
            schedule();
          } else {
            stop();
          }
        },
        { rootMargin: "120px 0px" },
      );
      intersectionObserver.observe(list);
    }

    list.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);
    list.addEventListener("click", onClickCapture, true);
    list.addEventListener("pointerenter", onPointerEnter);
    list.addEventListener("pointerleave", onPointerLeave);
    list.addEventListener("focusin", onFocusIn);
    list.addEventListener("focusout", onFocusOut);
    list.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    media.addEventListener?.("change", syncMedia);

    syncMedia();

    return () => {
      window.clearTimeout(suppressTimer);
      stop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      list.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      list.removeEventListener("click", onClickCapture, true);
      list.removeEventListener("pointerenter", onPointerEnter);
      list.removeEventListener("pointerleave", onPointerLeave);
      list.removeEventListener("focusin", onFocusIn);
      list.removeEventListener("focusout", onFocusOut);
      list.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      media.removeEventListener?.("change", syncMedia);
      delete list.dataset.ready;
      delete list.dataset.dragging;
    };
  }, []);

  return (
    <div className="mt-10 lg:mt-12">
      <ul
        ref={listRef}
        className="team-sphere"
        aria-label="Team members. Drag or use the arrow keys to rotate the sphere."
      >
        {TEAM_MEMBERS.map((member) => (
          <li key={member.name} className="team-sphere-item">
            <TeamCard member={member} compact />
          </li>
        ))}
      </ul>
    </div>
  );
}
