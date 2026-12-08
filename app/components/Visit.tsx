"use client";

import { useEffect, useState } from "react";
import { contact, rituals, addOns } from "@/lib/content";

const field =
  "w-full border-b border-cream/20 bg-transparent py-3 font-sans text-cream placeholder:text-cream/35 outline-none transition-colors focus:border-gold";

export default function Visit() {
  const [form, setForm] = useState({ name: "", ritual: rituals[2].name, dur: "60", date: "", time: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  // Service cards' "Book" buttons preselect the ritual and length here
  useEffect(() => {
    const onBook = (e: Event) => {
      const { ritual, dur } = (e as CustomEvent<{ ritual: string; dur: string }>).detail;
      setForm((f) => ({ ...f, ritual, dur }));
      setTimeout(() => document.getElementById("booking-name")?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener("nysa:book", onBook);
    return () => window.removeEventListener("nysa:book", onBook);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hi Nysa, I'd like to book a session.`,
      `Name: ${form.name}`,
      `Service: ${form.ritual}${addOns.includes(form.ritual) ? "" : ` (${form.dur} min)`}`,
      form.date && `Date: ${form.date}`,
      form.time && `Time: ${form.time}`,
    ].filter(Boolean);
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  };

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&z=16&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contact.mapQuery)}`;

  return (
    <section id="visit" className="relative overflow-hidden bg-plum-950 py-28 text-cream md:py-36">
      <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_80%_20%,rgba(138,42,106,0.35),transparent)]" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-10">
        <p className="reveal mb-6 flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.45em] text-gold-light/80">
          <span className="h-px w-10 bg-gold/60" /> Visit us
        </p>
        <h2 className="reveal max-w-3xl font-display text-[clamp(3rem,7vw,6rem)] leading-[0.95]">
          Your hour is <span className="font-script text-[1.15em] foil">waiting</span>
        </h2>

        <div className="mt-16 grid gap-14 lg:grid-cols-2">
          {/* Booking form → WhatsApp */}
          <form onSubmit={submit} className="reveal space-y-7 rounded-[2rem] border border-gold/15 bg-plum-900/60 p-8 backdrop-blur md:p-10">
            <p className="font-display text-2xl italic text-gold-light">Request a booking</p>
            <label className="block">
              <span className="sr-only">Your name</span>
              <input id="booking-name" required value={form.name} onChange={set("name")} placeholder="Your name" className={field} />
            </label>
            <div className="grid gap-7 sm:grid-cols-[1fr_auto]">
              <label className="block">
                <span className="sr-only">Service</span>
                <select value={form.ritual} onChange={set("ritual")} className={`${field} [&>option]:bg-plum-900`}>
                  {rituals.map((r) => <option key={r.name}>{r.name}</option>)}
                  {addOns.map((a) => <option key={a}>{a}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="sr-only">Duration</span>
                <select value={form.dur} onChange={set("dur")} className={`${field} [&>option]:bg-plum-900`}>
                  <option value="30">30 min</option>
                  <option value="60">60 min</option>
                </select>
              </label>
            </div>
            <div className="grid gap-7 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block font-sans text-[10px] uppercase tracking-[0.3em] text-cream/40">Date</span>
                <input type="date" value={form.date} onChange={set("date")} className={`${field} [color-scheme:dark]`} />
              </label>
              <label className="block">
                <span className="mb-1 block font-sans text-[10px] uppercase tracking-[0.3em] text-cream/40">Time (10am – 8pm)</span>
                <input type="time" min="10:00" max="20:00" value={form.time} onChange={set("time")} className={`${field} [color-scheme:dark]`} />
              </label>
            </div>
            <button type="submit" data-magnetic className="group relative w-full overflow-hidden rounded-full bg-gold py-4 font-sans text-[12px] uppercase tracking-[0.3em] text-plum-950">
              <span className="relative z-10">Send on WhatsApp</span>
              <span className="absolute inset-0 -translate-x-full bg-gold-light transition-transform duration-700 ease-silk group-hover:translate-x-0" />
            </button>
            <p className="text-center font-sans text-xs text-cream/40">We&apos;ll confirm your slot on WhatsApp.</p>
          </form>

          {/* Details + map */}
          <div className="flex flex-col gap-8">
            <dl className="reveal grid gap-8 sm:grid-cols-2" style={{ ["--d" as string]: "120ms" }}>
              <div>
                <dt className="font-sans text-[10px] uppercase tracking-[0.35em] text-gold/80">Call</dt>
                <dd className="mt-2"><a href={`tel:+91${contact.phone}`} className="font-display text-3xl hover:text-gold-light">{contact.phoneDisplay}</a></dd>
              </div>
              <div>
                <dt className="font-sans text-[10px] uppercase tracking-[0.35em] text-gold/80">Hours</dt>
                <dd className="mt-2 font-display text-3xl">{contact.hours}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-sans text-[10px] uppercase tracking-[0.35em] text-gold/80">Address</dt>
                <dd className="mt-2 font-display text-2xl leading-snug text-cream/90">
                  {contact.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
                </dd>
              </div>
            </dl>
            <div className="reveal group relative isolate min-h-72 flex-1 transform-gpu overflow-hidden rounded-[2rem] border border-gold/15" style={{ ["--d" as string]: "220ms" }}>
              <iframe
                title="Map to Nysa Beauty and Wellness Spa"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full [filter:grayscale(1)_sepia(0.35)_hue-rotate(280deg)_contrast(0.95)_brightness(0.9)] transition-[filter] duration-700 group-hover:[filter:none]"
              />
              <a href={directions} target="_blank" rel="noopener noreferrer" className="absolute bottom-4 right-4 rounded-full bg-plum-950/90 px-5 py-3 font-sans text-[11px] uppercase tracking-[0.28em] text-gold-light backdrop-blur hover:bg-gold hover:text-plum-950">
                Get directions ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
