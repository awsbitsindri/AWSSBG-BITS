"use client";

import { useEffect, useRef } from "react";

/**
 * Animated retro-cyber background adapted from the landing page backdrop at
 * https://aws-sbg.jssateb.ac.in/ — a perspective grid with scrolling horizon
 * lines, click ripples and scanlines.
 */

type Ripple = {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
};

export default function RetroCyberBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let disposed = false;
    let visible = true;
    let time = 0;

    const ripples: Ripple[] = [];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(rect.width, 300);
      height = Math.max(rect.height, 300);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const addRipple = (x: number, y: number) => {
      if (ripples.length > 5) ripples.shift();
      ripples.push({ x, y, radius: 5, maxRadius: 180, alpha: 0.35 });
    };

    const onClick = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      addRipple(event.clientX - rect.left, event.clientY - rect.top);
    };

    const draw = () => {
      if (disposed) return;
      time += 0.016;

      // Base fill
      ctx.fillStyle = "#0B0B0E";
      ctx.fillRect(0, 0, width, height);

      // Soft central glow
      const glow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        40,
        width * 0.5,
        height * 0.45,
        Math.max(width, height) * 0.65,
      );
      glow.addColorStop(0, "rgba(108, 43, 217, 0.14)");
      glow.addColorStop(0.5, "rgba(24, 18, 38, 0.25)");
      glow.addColorStop(1, "rgba(11, 11, 14, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Perspective grid
      ctx.save();
      const horizon = height * 0.32;
      const spacing = 55;
      const scroll = (time * 28) % 45;
      const center = width * 0.5;
      const lineCount = Math.ceil(width / spacing) + 12;
      ctx.lineWidth = 1;

      for (let i = -lineCount / 2; i <= lineCount / 2; i += 1) {
        const x = center + i * (spacing * 1.6);
        const alpha = Math.max(0, 0.12 - Math.abs(i) * 0.005);
        ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(center, horizon);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = scroll; y < height - horizon; y += 38) {
        const t = y / (height - horizon);
        const screenY = horizon + Math.pow(t, 1.6) * (height - horizon);
        const alpha = Math.sin(t * Math.PI) * 0.16;
        ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(0, screenY);
        ctx.lineTo(width, screenY);
        ctx.stroke();
      }
      ctx.restore();

      // Click ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const ripple = ripples[i];
        ripple.radius += 3;
        ripple.alpha *= 0.95;
        if (ripple.alpha < 0.01 || ripple.radius > ripple.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(168, 85, 247, ${ripple.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }

      // Scanlines
      ctx.fillStyle = "rgba(0, 0, 0, 0.04)";
      for (let y = 0; y < height; y += 4) {
        ctx.fillRect(0, y, width, 1.5);
      }

      if (visible) {
        rafId = requestAnimationFrame(draw);
      } else {
        rafId = 0;
      }
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    window.addEventListener("pointerdown", onClick, { passive: true });

    const onVisibilityChange = () => {
      visible = !document.hidden;
      if (visible && !rafId && !disposed) {
        rafId = requestAnimationFrame(draw);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    visible = !document.hidden;

    rafId = requestAnimationFrame(draw);

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("pointerdown", onClick);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0B0B0E]"
    >
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 45%, rgba(11, 11, 14, 0.4) 80%, rgba(11, 11, 14, 0.85) 100%)",
        }}
      />
    </div>
  );
}
