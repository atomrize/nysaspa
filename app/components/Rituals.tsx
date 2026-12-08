"use client";

import { useEffect, useRef, useState } from "react";
import ImageSlot from "./ImageSlot";
import Lotus from "./Lotus";
import { addOns, contact, rituals, type Ritual } from "@/lib/content";

function Price({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / 700);
      const e = 1 - Math.pow(1 - k, 4);
      setShown(Math.round(a + (value - a) * e));
      if (k < 1) raf = requestAnimationFrame(step);
      else from.current = value;
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>₹{shown.toLocaleString("en-IN")}</>;
}

/** Tells the booking form which ritual to preselect, then scrolls to it. */
function book(ritual: string, dur: number) {
  window.dispatchEvent(new CustomEvent("nysa:book", { detail: { ritual, dur: String(dur) } }));
  document.getElementById("visit")?.scrollIntoView({ behavior: "smooth" });
}

function waLink(r: Ritual, dur: number) {
  const msg = `Hi Nysa, I'd like to book a ${r.name} (${dur} min). What slots do you have?`;
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}`;
}

/** Spotlight that follows the pointer inside a card. */
function spot(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function Card({ r, i, dur, featured = false }: { r: Ritual; i: number; dur: 30 | 60; featured?: boolean }) {
  return (
    <article
      onPointerMove={spot}
      className={`reveal group relative flex overflow-hidden rounded-[1.75rem] border border-gold/15 bg-plum-950/50 transition-[border-color,transform,box-shadow] duration-700 ease-silk hover:-translate-y-2 hover:border-gold/50 hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ${
        featured ? "flex-col md:col-span-2 lg:col-span-3 lg:flex-row" : "flex-col"
      }`}
      style={{ ["--d" as string]: `${(i % 3) * 110}ms` }}
    >
      {/* pointer spotlight */}
      <span className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(380px_circle_at_var(--mx)_var(--my),rgba(234,211,154,0.12),transparent_60%)]" />

      <div className={`relative overflow-hidden ${featured ? "lg:w-[58%]" : ""}`}>
        <div className="h-full transition-transform duration-[1.4s] ease-silk group-hover:scale-[1.07]">
          <ImageSlot
            slot={r.image}
            tone="dark"
            sizes={featured ? "(min-width:1024px) 60vw, 100vw" : "(min-width:1024px) 30vw, (min-width:768px) 50vw, 100vw"}
            className={featured ? "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[26rem]" : "aspect-[4/3]"}
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum-950/70 via-transparent to-transparent" />
      </div>

      <div className={`relative z-20 flex flex-1 flex-col p-7 ${featured ? "lg:justify-center lg:p-14" : ""}`}>
        {featured && <Lotus className="mb-6 w-12 text-gold" />}
        <p className="mb-3 font-sans text-[10px] uppercase tracking-[0.32em] text-gold">
          {String(i + 1).padStart(2, "0")} · {r.tag}
        </p>
        <h3 className={`font-display leading-tight text-cream transition-colors duration-500 group-hover:text-gold-light ${featured ? "text-4xl md:text-6xl" : "text-3xl"}`}>
          {featured ? (
            <>
              Signature <span className="whitespace-nowrap font-script text-[1.15em] foil">Four-Hands</span>
            </>
          ) : (
            r.name
          )}
        </h3>
        <p className={`mt-3 font-sans leading-relaxed text-cream/60 ${featured ? "max-w-md text-base" : "text-sm"}`}>{r.note}</p>

        <div className="mt-6 flex items-baseline justify-between border-t border-cream/10 pt-5">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-cream/40">{dur} min</span>
          <span className={`font-display tabular-nums text-gold-light ${featured ? "text-5xl" : "text-3xl"}`}>
            <Price value={dur === 30 ? r.price30 : r.price60} />
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            onClick={() => book(r.name, dur)}
            className="group/b relative overflow-hidden rounded-full bg-gold py-3 font-sans text-[11px] uppercase tracking-[0.25em] text-plum-950"
          >
            <span className="relative z-10">Book</span>
            <span className="absolute inset-0 -translate-x-full bg-gold-light transition-transform duration-500 ease-silk group-hover/b:translate-x-0" />
          </button>
          <a
            href={waLink(r, dur)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-cream/20 py-3 text-center font-sans text-[11px] uppercase tracking-[0.25em] text-cream/80 transition-colors hover:border-gold hover:text-gold-light"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Rituals() {
  const [dur, setDur] = useState<30 | 60>(60);
  const regular = rituals.slice(0, -1);
  const signature = rituals[rituals.length - 1];

  return (
    <section id="rituals" className="relative overflow-hidden bg-plum-900 py-28 text-cream md:py-40">
      <div className="absolute inset-0 bg-[radial-gradient(50%_40%_at_100%_0%,rgba(138,42,106,0.45),transparent),radial-gradient(40%_40%_at_0%_100%,rgba(201,161,74,0.12),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="reveal mb-6 flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.45em] text-gold-light/80">
              <span className="h-px w-10 bg-gold/60" /> Massage services
            </p>
            <h2 className="reveal font-display text-[clamp(3rem,7vw,6rem)] leading-[0.95]">
              Choose your <span className="font-script text-[1.15em] foil">ritual</span>
            </h2>
            <p className="reveal mt-5 max-w-md font-sans leading-relaxed text-cream/60">
              Seven massages, each in a private room. Pick a length and the prices update.
            </p>
          </div>

          <div className="reveal relative flex w-fit rounded-full border border-gold/30 p-1" role="radiogroup" aria-label="Session length">
            <span
              className="absolute bottom-1 top-1 w-[calc(50%-4px)] rounded-full bg-gold transition-transform duration-500 ease-silk"
              style={{ transform: dur === 30 ? "translateX(0)" : "translateX(100%)" }}
            />
            {[30, 60].map((d) => (
              <button
                key={d}
                role="radio"
                aria-checked={dur === d}
                onClick={() => setDur(d as 30 | 60)}
                className={`relative z-10 w-32 rounded-full py-3 font-sans text-[12px] uppercase tracking-[0.28em] transition-colors duration-500 ${dur === d ? "text-plum-950" : "text-cream/70 hover:text-cream"}`}
              >
                {d} min
              </button>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {regular.map((r, i) => (
            <Card key={r.name} r={r} i={i} dur={dur} />
          ))}
          <Card r={signature} i={regular.length} dur={dur} featured />
        </div>

        <div className="reveal mt-14 flex flex-col gap-6 rounded-3xl border border-gold/20 bg-plum-950/40 p-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Lotus className="w-10 shrink-0 text-gold" />
            <p className="font-display text-2xl italic text-cream/90">Also available</p>
          </div>
          <ul className="flex flex-wrap gap-3">
            {addOns.map((a) => (
              <li key={a} className="rounded-full border border-cream/15 px-5 py-2 font-sans text-[12px] uppercase tracking-[0.2em] text-cream/75 transition-colors hover:border-gold hover:text-gold-light">
                {a}
              </li>
            ))}
          </ul>
          <a href={`tel:+91${contact.phone}`} className="font-sans text-[12px] uppercase tracking-[0.28em] text-gold-light underline decoration-gold/40 underline-offset-8 hover:decoration-gold">
            Ask for prices
          </a>
        </div>
      </div>
    </section>
  );
}
