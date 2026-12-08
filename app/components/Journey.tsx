"use client";

import { useEffect, useRef } from "react";
import { Rise } from "./Reveal";

const steps = [
  { title: "Arrive", body: "Leave your shoes and your day at the door. Settle into the lounge for a few quiet minutes." },
  { title: "Choose", body: "Tell your therapist where you hold tension, how firm you like it, and pick your oil." },
  { title: "Surrender", body: "A private room, warm towels, low light. The next thirty or sixty minutes are yours." },
  { title: "Linger", body: "No rushing out. Take a moment, sip some water, and step back into the world slowly." },
];

export default function Journey() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const r = wrapRef.current!.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
      lineRef.current!.style.transform = `scaleY(${p})`;
      wrapRef.current!.querySelectorAll<HTMLElement>("[data-step]").forEach((el) => {
        const er = el.getBoundingClientRect();
        el.classList.toggle("is-lit", er.top < vh * 0.6);
      });
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative bg-cream py-28 md:py-40">
      <div className="mx-auto grid max-w-6xl gap-16 px-5 md:px-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="reveal mb-6 flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.45em] text-berry">
            <span className="h-px w-10 bg-berry/50" /> Your visit
          </p>
          <Rise as="h2" text="An hour, unhurried." className="block font-display text-[clamp(2.8rem,5.5vw,5rem)] leading-[0.95] text-plum-800" />
          <p className="reveal mt-6 max-w-sm font-sans leading-relaxed text-ink/70">
            Every visit follows the same gentle rhythm, so all you have to do is show up.
          </p>
        </div>

        <div ref={wrapRef} className="relative pl-14 md:pl-20">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-plum-800/10 md:left-6" />
          <div ref={lineRef} className="absolute bottom-0 left-4 top-0 w-px origin-top scale-y-0 bg-gradient-to-b from-gold via-berry to-gold md:left-6" />
          {steps.map((s, i) => (
            <div key={s.title} data-step className="journey-step relative pb-20 last:pb-0">
              <span className="journey-dot absolute -left-14 top-2 grid h-8 w-8 place-items-center rounded-full border border-plum-800/20 bg-cream font-display text-sm italic text-plum-800/50 transition-all duration-700 md:-left-20 md:h-12 md:w-12">
                {i + 1}
              </span>
              <h3 className="journey-title font-display text-4xl text-plum-800/30 transition-colors duration-700 md:text-6xl">{s.title}</h3>
              <p className="journey-body mt-4 max-w-md font-sans text-[15px] leading-relaxed text-ink/40 transition-colors duration-700">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .journey-step.is-lit .journey-dot { background: var(--color-plum-800); color: var(--color-gold-light); border-color: var(--color-gold); box-shadow: 0 0 0 8px rgba(201,161,74,.15); }
        .journey-step.is-lit .journey-title { color: var(--color-plum-800); }
        .journey-step.is-lit .journey-body { color: rgba(42,22,34,.75); }
      `}</style>
    </section>
  );
}
