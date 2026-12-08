"use client";

import { useEffect, useRef } from "react";
import ImageSlot from "./ImageSlot";
import { Rise } from "./Reveal";

const STATEMENT =
  "Nysa is a small sanctuary on PJR Enclave Road, built for one simple thing: giving you an hour where nobody needs anything from you. Warm rooms, unhurried hands, and oils chosen for the way you feel today.";

const pillars = [
  { n: "I", title: "Relax", body: "Soft light, quiet rooms and the first long exhale you have taken all week." },
  { n: "II", title: "Rejuvenate", body: "Therapists who read your shoulders before you say a word, and work at your pace." },
  { n: "III", title: "Reconnect", body: "Step back into Chanda Nagar feeling like yourself again, only lighter." },
];

export default function Philosophy() {
  const textRef = useRef<HTMLParagraphElement>(null);

  // Words fill in from faint to full ink as the paragraph scrolls through the viewport
  useEffect(() => {
    const el = textRef.current!;
    const words = Array.from(el.querySelectorAll<HTMLSpanElement>("span"));
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const lit = p * words.length;
      words.forEach((w, i) => {
        w.style.opacity = String(Math.min(1, Math.max(0.14, lit - i + 0.14)));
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
    <section id="philosophy" className="relative overflow-hidden bg-cream py-28 md:py-40">
      <div className="pointer-events-none absolute -left-20 top-10 select-none font-script text-[28rem] leading-none text-blush/50" aria-hidden>
        N
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <p className="reveal mb-10 flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.45em] text-berry">
          <span className="h-px w-10 bg-berry/50" /> Our philosophy
        </p>

        <div className="grid gap-16 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
          <p ref={textRef} className="font-display text-[clamp(1.9rem,4vw,3.6rem)] leading-[1.15] text-plum-800">
            {STATEMENT.split(" ").map((w, i) => (
              <span key={i} className="transition-opacity duration-300" style={{ opacity: 0.14 }}>
                {w}{" "}
              </span>
            ))}
          </p>
          <div className="relative">
            <div className="wipe-reveal">
              <ImageSlot slot="philosophy" sizes="(min-width:1024px) 28vw, 90vw" className="aspect-[4/5] rounded-[200px_200px_12px_12px]" />
            </div>
            <span className="absolute -bottom-6 -right-2 font-script text-6xl text-gold">breathe in</span>
          </div>
        </div>

        <div className="mt-28 grid gap-px overflow-hidden rounded-2xl bg-plum-800/10 md:grid-cols-3">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className="reveal group relative bg-cream p-10 transition-colors duration-700 hover:bg-plum-900"
              style={{ ["--d" as string]: `${i * 120}ms` }}
            >
              <span className="font-display text-sm italic text-gold-deep transition-colors group-hover:text-gold">{p.n}</span>
              <Rise as="h3" text={p.title} className="mt-6 block font-display text-5xl text-plum-800 transition-colors duration-700 group-hover:text-cream" />
              <p className="mt-5 max-w-xs font-sans text-[15px] leading-relaxed text-ink/70 transition-colors duration-700 group-hover:text-cream/70">{p.body}</p>
              <span className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gold transition-transform duration-700 ease-silk group-hover:scale-x-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
