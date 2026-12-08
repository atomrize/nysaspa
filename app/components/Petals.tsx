"use client";

import { useEffect, useRef } from "react";

type Petal = { x: number; y: number; s: number; r: number; vr: number; vy: number; sway: number; phase: number; hue: number; a: number; f: number };

const COLORS = ["227,154,180", "243,217,225", "234,211,154", "201,161,74", "255,240,245"];

/**
 * Drifting lotus petals on a canvas. Mouse gently pushes them aside.
 * Past the first screen only `calmRatio` of the petals stay, fading in and out softly.
 */
export default function Petals({
  count = 26,
  calmRatio = 1,
  className = "pointer-events-none absolute inset-0 h-full w-full",
}: {
  count?: number;
  calmRatio?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0, h = 0, raf = 0, visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const make = (initial: boolean): Petal => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : -30,
      s: 6 + Math.random() * 12,
      r: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.02,
      vy: 0.25 + Math.random() * 0.55,
      sway: 0.4 + Math.random() * 1.2,
      phase: Math.random() * Math.PI * 2,
      hue: Math.floor(Math.random() * COLORS.length),
      a: 0.35 + Math.random() * 0.5,
      f: 1,
    });
    const petals = Array.from({ length: count }, () => make(true));

    const draw = (p: Petal) => {
      if (p.f < 0.01) return;
      ctx.save();
      ctx.globalAlpha = p.f;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      const g = ctx.createLinearGradient(0, -p.s, 0, p.s);
      g.addColorStop(0, `rgba(${COLORS[p.hue]},${p.a})`);
      g.addColorStop(1, `rgba(${COLORS[p.hue]},${p.a * 0.25})`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, -p.s);
      ctx.bezierCurveTo(p.s * 0.75, -p.s * 0.4, p.s * 0.55, p.s * 0.7, 0, p.s);
      ctx.bezierCurveTo(-p.s * 0.55, p.s * 0.7, -p.s * 0.75, -p.s * 0.4, 0, -p.s);
      ctx.fill();
      ctx.restore();
    };

    let t = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      t += 1;
      ctx.clearRect(0, 0, w, h);
      const calm = window.scrollY > window.innerHeight * 0.75;
      const keep = calm ? Math.round(petals.length * calmRatio) : petals.length;
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.f += ((i < keep ? 1 : 0) - p.f) * 0.03;
        p.y += p.vy;
        p.x += Math.sin(t * 0.01 + p.phase) * p.sway * 0.5 + 0.15;
        p.r += p.vr;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 14000) {
          const f = (14000 - d2) / 14000;
          p.x += (dx / Math.sqrt(d2 + 1)) * f * 3;
          p.y += (dy / Math.sqrt(d2 + 1)) * f * 2;
          p.vr += 0.002 * f;
        }
        if (p.y > h + 30 || p.x > w + 30) petals[i] = { ...make(false), f: p.f };
        draw(p);
      }
    };
    tick();

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [count, calmRatio]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
