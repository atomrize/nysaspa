"use client";

import { useEffect, useRef } from "react";

/** Soft trailing gold ring on fine pointers + magnetic pull on [data-magnetic]. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ring.current!;
    let tx = -100, ty = -100, x = -100, y = -100, raf = 0, big = false;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      const t = (e.target as HTMLElement).closest("a, button, [data-magnetic], select, input");
      big = !!t;
    };
    const loop = () => {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18;
      el.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${big ? 1.9 : 1})`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    el.style.opacity = "1";

    const mags = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const onMagMove = (e: PointerEvent) => {
      const m = e.currentTarget as HTMLElement;
      const r = m.getBoundingClientRect();
      m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    };
    const onMagLeave = (e: PointerEvent) => ((e.currentTarget as HTMLElement).style.transform = "");
    mags.forEach((m) => {
      m.style.transition = "transform .5s cubic-bezier(.22,1,.36,1)";
      m.addEventListener("pointermove", onMagMove);
      m.addEventListener("pointerleave", onMagLeave);
    });

    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      mags.forEach((m) => {
        m.removeEventListener("pointermove", onMagMove);
        m.removeEventListener("pointerleave", onMagLeave);
      });
    };
  }, []);

  return (
    <div
      ref={ring}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] h-9 w-9 rounded-full border border-gold opacity-0 transition-[scale,opacity] duration-300"
    />
  );
}
