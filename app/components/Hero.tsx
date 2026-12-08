"use client";

import { useEffect, useRef } from "react";
import ImageSlot from "./ImageSlot";
import CircleText from "./CircleText";
import Lotus from "./Lotus";
import LogoMark from "./LogoMark";
import { rituals } from "@/lib/content";

export default function Hero() {
  const archRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);

  // Mouse parallax on the arch + scroll drift on the wordmark
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const loop = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      const sy = window.scrollY;
      if (archRef.current) archRef.current.style.transform = `translate3d(${cx * -14}px, ${cy * -10 + sy * 0.12}px, 0)`;
      if (wordRef.current) wordRef.current.style.transform = `translate3d(${cx * 10}px, ${sy * -0.18}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const marquee = [...rituals.map((r) => r.name), "Foot · Head · Back & Shoulder"];

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-plum-950 text-cream">
      {/* Atmosphere */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_75%_40%,rgba(138,42,106,0.55),transparent_70%),radial-gradient(40%_50%_at_10%_90%,rgba(201,161,74,0.18),transparent_70%)]" />
      <div className="absolute right-[8%] top-[18%] -z-10 h-[46vmax] w-[46vmax] rounded-full bg-berry/30 blur-[120px] [animation:breathe_9s_ease-in-out_infinite]" />

      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-5 pb-10 pt-32 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:pt-28">
        <div ref={wordRef} className="relative z-10 will-change-transform">
          <div className="hero-logo relative mb-6 w-24 md:w-32">
            <span className="absolute inset-0 -z-10 rounded-full bg-berry/40 blur-2xl [animation:breathe_6s_ease-in-out_infinite]" />
            <LogoMark id="hero" className="w-full drop-shadow-[0_4px_18px_rgba(201,161,74,0.25)]" />
          </div>
          <p className="reveal mb-6 flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.45em] text-gold-light/80" style={{ ["--d" as string]: "2300ms" }}>
            <span className="h-px w-10 bg-gold/60" /> Chanda Nagar · Hyderabad
          </p>
          <h1 className="relative">
            <span className="sr-only">Nysa Beauty and Wellness Spa</span>
            <span aria-hidden className="hero-word block font-script text-[clamp(6.5rem,19vw,15rem)] leading-[1.2] foil">Nysa</span>
            <span aria-hidden className="reveal mt-1 block font-display text-[clamp(1.1rem,2.4vw,1.9rem)] uppercase tracking-[0.22em] text-cream/90 sm:tracking-[0.42em]" style={{ ["--d" as string]: "2700ms" }}>
              Beauty &amp; Wellness Spa
            </span>
          </h1>
          <p className="reveal mt-8 max-w-md font-display text-2xl italic leading-snug text-blush/80" style={{ ["--d" as string]: "2900ms" }}>
            An unhurried hour, warm oil, quiet hands. Leave lighter than you came in.
          </p>
          <div className="reveal mt-10 flex flex-wrap items-center gap-4" style={{ ["--d" as string]: "3100ms" }}>
            <a href="#visit" data-magnetic className="group relative overflow-hidden rounded-full bg-gold px-8 py-4 font-sans text-[12px] uppercase tracking-[0.28em] text-plum-950">
              <span className="relative z-10">Reserve a ritual</span>
              <span className="absolute inset-0 -translate-x-full bg-gold-light transition-transform duration-700 ease-silk group-hover:translate-x-0" />
            </a>
            <a href="#rituals" className="group flex items-center gap-3 font-sans text-[12px] uppercase tracking-[0.28em] text-cream/80 hover:text-cream">
              See the menu
              <span className="inline-block h-px w-8 bg-gold transition-all duration-500 group-hover:w-14" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
          <div ref={archRef} className="relative will-change-transform">
            {/* gold offset outline */}
            <div className="absolute -right-4 -top-4 bottom-4 left-4 rounded-t-full border border-gold/50" />
            <div className="arch-reveal" style={{ ["--d" as string]: "2200ms" }}>
              <ImageSlot slot="hero" tone="dark" preload sizes="(min-width:1024px) 40vw, 90vw" className="aspect-[3/4] rounded-t-full" />
            </div>
            <div className="absolute -bottom-10 -left-10 grid h-36 w-36 place-items-center text-gold-light md:h-44 md:w-44">
              <CircleText id="hero-badge" text="Relax · Rejuvenate · Reconnect · " className="absolute inset-0" />
              <Lotus className="w-12 text-gold" />
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative border-y border-gold/20 py-5">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-2xl italic text-cream/70 md:text-3xl">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-10">
              {m}
              <Lotus className="w-7 text-gold/70" />
            </span>
          ))}
        </div>
      </div>

      <style>{`
        .hero-word { opacity: 0; filter: blur(14px); transform: translateY(30px) scale(1.04); animation: hero-in 1.8s var(--ease-silk) 2.2s forwards, foil 7s linear infinite; }
        @keyframes hero-in { to { opacity: 1; filter: blur(0); transform: none; } }
        .hero-logo { opacity: 0; transform: translateY(16px) scale(0.85); animation: hero-in 1.4s var(--ease-silk) 2.05s forwards; }
      `}</style>
    </section>
  );
}
