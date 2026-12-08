"use client";

import { useEffect, useRef } from "react";
import ImageSlot from "./ImageSlot";
import type { ImageKey } from "@/lib/content";

const frames: { slot: ImageKey; title: string; caption: string; shape: string }[] = [
  { slot: "spaceReception", title: "Reception", caption: "Greeted by the Buddha wall and a soft candle glow.", shape: "aspect-[16/10] w-[85vw] md:w-[44vw] rounded-3xl" },
  { slot: "spaceLounge", title: "The Lounge", caption: "Sink in, breathe out, wait for your therapist.", shape: "aspect-[16/9] w-[88vw] md:w-[48vw] rounded-3xl" },
  { slot: "spaceCorridor", title: "The Corridor", caption: "Private rooms framed in calm art.", shape: "aspect-[16/10] w-[85vw] md:w-[40vw] rounded-3xl" },
  { slot: "spaceRoom", title: "Private Suites", caption: "Warm wood, soft light, a door that closes.", shape: "aspect-[4/5] w-[72vw] md:w-[30vw] rounded-t-full" },
  { slot: "spaceDetail", title: "The Details", caption: "Hot stones, fresh linen, oils warmed for you.", shape: "aspect-square w-[70vw] md:w-[28vw] rounded-full" },
];

/** Pinned section: vertical scroll drives a horizontal gallery. */
export default function Space() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current!;
    const track = trackRef.current!;
    let raf = 0;
    const size = () => {
      const dist = track.scrollWidth - window.innerWidth;
      section.style.height = `${window.innerHeight + Math.max(0, dist)}px`;
    };
    const update = () => {
      const dist = track.scrollWidth - window.innerWidth;
      const top = section.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, -top / Math.max(1, dist)));
      track.style.transform = `translate3d(${-p * dist}px,0,0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      track.querySelectorAll<HTMLElement>("[data-par]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const c = (r.left + r.width / 2) / window.innerWidth - 0.5;
        el.style.transform = `translate3d(${c * -40}px,0,0) scale(1.15)`;
      });
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    const onResize = () => { size(); update(); };
    size();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section id="space" ref={sectionRef} className="relative bg-sand">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div ref={trackRef} className="flex w-max items-center gap-10 px-5 will-change-transform md:gap-16 md:px-10">
          <div className="w-[80vw] shrink-0 md:w-[34vw]">
            <p className="mb-6 flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.45em] text-berry">
              <span className="h-px w-10 bg-berry/50" /> The space
            </p>
            <h2 className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.95] text-plum-800">
              Step <span className="font-script text-[1.2em] text-berry">inside</span>
              <br /> Nysa
            </h2>
            <p className="mt-6 max-w-sm font-sans leading-relaxed text-ink/70">
              A walk-through of the rooms you will spend your hour in. Keep scrolling.
            </p>
            <span className="mt-8 inline-flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.3em] text-plum-800/60">
              Scroll <span className="inline-block h-px w-16 bg-plum-800/40" /> →
            </span>
          </div>

          {frames.map((f, i) => (
            <figure key={f.slot} className={`shrink-0 ${i % 2 ? "md:mt-24" : "md:-mt-16"}`}>
              <div className={`relative isolate transform-gpu overflow-hidden ${f.shape}`}>
                <div data-par className="absolute inset-0 will-change-transform">
                  <ImageSlot slot={f.slot} sizes="(min-width:768px) 38vw, 80vw" className="h-full w-full" />
                </div>
              </div>
              <figcaption className="mt-5 flex items-baseline gap-4">
                <span className="font-display text-sm italic text-gold-deep">0{i + 1}</span>
                <span>
                  <span className="block font-display text-3xl text-plum-800">{f.title}</span>
                  <span className="block max-w-xs font-sans text-sm text-ink/60">{f.caption}</span>
                </span>
              </figcaption>
            </figure>
          ))}
          <div className="w-[10vw] shrink-0" />
        </div>

        <div className="absolute bottom-10 left-5 right-5 h-px bg-plum-800/10 md:left-10 md:right-10">
          <div ref={barRef} className="h-full origin-left scale-x-0 bg-berry" />
        </div>
      </div>
    </section>
  );
}
