"use client";

import { useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

interface GridBeam {
  axis: "x" | "y";
  index: number;
  pos: number;
  speed: number;
  length: number;
  alpha: number;
}

interface InteractiveGridProps {
  cellSize?: number;
  maskBottomFade?: boolean;
  forceDark?: boolean;
}

export default function InteractiveGrid({
  cellSize = 56,
  maskBottomFade = true,
  forceDark = true,
}: InteractiveGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    // On touch/mobile or reduced-motion devices, skip the 60fps canvas loop & ResizeObserver
    // entirely — Mot7kmBackground already renders the crisp pure-CSS 80px blueprint grid.
    if (!canHover || prefersReducedMotion) {
      return;
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationFrameId = 0;
    let initRafId = 0;
    let cachedRect: DOMRect | null = null;
    let rectDirty = true;

    // Smoothly lerped pointer for silky spotlight
    const target = { x: -9999, y: -9999, active: false };
    const current = { x: -9999, y: -9999 };
    const ripples: Ripple[] = [];
    const beams: GridBeam[] = [];

    const seedBeams = () => {
      beams.length = 0;
      const cols = Math.max(1, Math.floor(width / cellSize));
      const rows = Math.max(1, Math.floor(height / cellSize));
      for (let i = 0; i < 4; i++) {
        const axis = i % 2 === 0 ? "x" : "y";
        beams.push({
          axis,
          index: Math.floor(Math.random() * (axis === "x" ? rows : cols)) + 1,
          pos: Math.random() * (axis === "x" ? width : height),
          speed: 0.9 + Math.random() * 0.7,
          length: 110 + Math.random() * 70,
          alpha: 0.25 + Math.random() * 0.2,
        });
      }
    };

    const applySize = (nextWidth: number, nextHeight: number) => {
      if (nextWidth <= 0 || nextHeight <= 0) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rectDirty = true;
      if (beams.length === 0) {
        seedBeams();
      }
    };

    const getCanvasRect = () => {
      if (rectDirty || !cachedRect) {
        cachedRect = canvas.getBoundingClientRect();
        rectDirty = false;
      }
      return cachedRect;
    };

    const markRectDirty = () => {
      rectDirty = true;
    };

    // Defer initial geometric read to next animation frame to avoid mount forced reflow
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      applySize(entry.contentRect.width, entry.contentRect.height);
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    initRafId = requestAnimationFrame(() => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      cachedRect = rect;
      rectDirty = false;
      applySize(rect.width, rect.height);
    });

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = getCanvasRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        if (!target.active) {
          current.x = x;
          current.y = y;
        }
        target.x = x;
        target.y = y;
        target.active = true;
      } else {
        target.active = false;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = getCanvasRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        ripples.push({ x, y, radius: 0, alpha: 0.45 });
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("scroll", markRectDirty, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (target.active) {
        current.x += (target.x - current.x) * 0.14;
        current.y += (target.y - current.y) * 0.14;
      }

      const isDark =
        forceDark || document.documentElement.classList.contains("dark");
      const cols = Math.ceil(width / cellSize) + 1;
      const rows = Math.ceil(height / cellSize) + 1;
      const accentRGB = isDark ? "56, 189, 248" : "22, 131, 199";

      // 1. Soft atmospheric radial spotlight behind the grid
      if (target.active) {
        const glow = ctx.createRadialGradient(
          current.x,
          current.y,
          0,
          current.x,
          current.y,
          300
        );
        glow.addColorStop(
          0,
          `rgba(${accentRGB}, ${isDark ? 0.11 : 0.08})`
        );
        glow.addColorStop(
          0.5,
          `rgba(${accentRGB}, ${isDark ? 0.04 : 0.025})`
        );
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Crisp, understated base architectural grid lines
      ctx.strokeStyle = isDark
        ? "rgba(148, 163, 184, 0.065)"
        : "rgba(15, 23, 42, 0.045)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let c = 0; c <= cols; c++) {
        const x = c * cellSize + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let r = 0; r <= rows; r++) {
        const y = r * cellSize + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // 3. Cursor-illuminated grid lines (radial stroke mask effect)
      if (target.active && !prefersReducedMotion) {
        const lineGlow = ctx.createRadialGradient(
          current.x,
          current.y,
          0,
          current.x,
          current.y,
          220
        );
        lineGlow.addColorStop(0, `rgba(${accentRGB}, ${isDark ? 0.32 : 0.25})`);
        lineGlow.addColorStop(0.6, `rgba(${accentRGB}, ${isDark ? 0.1 : 0.08})`);
        lineGlow.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.strokeStyle = lineGlow;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let c = 0; c <= cols; c++) {
          const x = c * cellSize + 0.5;
          if (Math.abs(x - current.x) < 220) {
            ctx.moveTo(x, Math.max(0, current.y - 220));
            ctx.lineTo(x, Math.min(height, current.y + 220));
          }
        }
        for (let r = 0; r <= rows; r++) {
          const y = r * cellSize + 0.5;
          if (Math.abs(y - current.y) < 220) {
            ctx.moveTo(Math.max(0, current.x - 220), y);
            ctx.lineTo(Math.min(width, current.x + 220), y);
          }
        }
        ctx.stroke();
      }

      // 4. Subtle fiber-optic beams gliding along grid lines
      if (!prefersReducedMotion) {
        for (const beam of beams) {
          beam.pos += beam.speed;
          if (beam.axis === "x") {
            const y = beam.index * cellSize + 0.5;
            if (beam.pos - beam.length > width) {
              beam.pos = -20;
              beam.index = Math.floor(Math.random() * Math.max(1, rows - 1)) + 1;
            }
            const grad = ctx.createLinearGradient(
              beam.pos - beam.length,
              y,
              beam.pos,
              y
            );
            grad.addColorStop(0, `rgba(${accentRGB}, 0)`);
            grad.addColorStop(1, `rgba(${accentRGB}, ${beam.alpha})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(beam.pos - beam.length, y);
            ctx.lineTo(beam.pos, y);
            ctx.stroke();
          } else {
            const x = beam.index * cellSize + 0.5;
            if (beam.pos - beam.length > height) {
              beam.pos = -20;
              beam.index = Math.floor(Math.random() * Math.max(1, cols - 1)) + 1;
            }
            const grad = ctx.createLinearGradient(
              x,
              beam.pos - beam.length,
              x,
              beam.pos
            );
            grad.addColorStop(0, `rgba(${accentRGB}, 0)`);
            grad.addColorStop(1, `rgba(${accentRGB}, ${beam.alpha})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(x, beam.pos - beam.length);
            ctx.lineTo(x, beam.pos);
            ctx.stroke();
          }
        }
      }

      // 5. Subtle crosshairs at intersections near cursor / ripples
      const maxInfluence = 180;
      for (let c = 0; c <= cols; c++) {
        const ix = c * cellSize + 0.5;
        for (let r = 0; r <= rows; r++) {
          const iy = r * cellSize + 0.5;
          let intensity = 0;

          if (target.active) {
            const dist = Math.hypot(ix - current.x, iy - current.y);
            if (dist < maxInfluence) {
              intensity = Math.max(intensity, 1 - dist / maxInfluence);
            }
          }

          for (const rp of ripples) {
            const dist = Math.hypot(ix - rp.x, iy - rp.y);
            const band = Math.abs(dist - rp.radius);
            if (band < 42) {
              intensity = Math.max(intensity, (1 - band / 42) * rp.alpha);
            }
          }

          if (intensity > 0.08) {
            ctx.strokeStyle = `rgba(${accentRGB}, ${intensity * 0.7})`;
            ctx.lineWidth = 1;
            const arm = 3 + intensity * 2.5;
            ctx.beginPath();
            ctx.moveTo(ix - arm, iy);
            ctx.lineTo(ix + arm, iy);
            ctx.moveTo(ix, iy - arm);
            ctx.lineTo(ix, iy + arm);
            ctx.stroke();
          }
        }
      }

      // 6. Advance click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].radius += 6.5;
        ripples[i].alpha *= 0.955;
        if (ripples[i].alpha < 0.02 || ripples[i].radius > Math.max(width, height)) {
          ripples.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(initRafId);
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("scroll", markRectDirty);
    };
  }, [cellSize, forceDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
      style={
        maskBottomFade
          ? {
              maskImage:
                "linear-gradient(to bottom, #000 0%, #000 82%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 0%, #000 82%, transparent 100%)",
            }
          : undefined
      }
    />
  );
}
