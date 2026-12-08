"use client";

import { useEffect, useState } from "react";
import Lotus from "./Lotus";
import { contact } from "@/lib/content";

const links = [
  { href: "#philosophy", label: "Philosophy" },
  { href: "#services", label: "Services" },
  { href: "#space", label: "The Space" },
  { href: "#offer", label: "Packages" },
  { href: "#visit", label: "Visit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > last && y > 400);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-silk ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${solid ? "bg-cream/80 py-3 shadow-[0_1px_0_rgba(94,26,73,0.08)] backdrop-blur-xl" : "py-6"}`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10">
          <a href="#top" className={`group flex items-center gap-2 transition-colors ${solid ? "text-plum-800" : "text-gold-light"}`}>
            <Lotus className="w-9 transition-transform duration-700 group-hover:rotate-[360deg]" />
            <span className="font-script text-3xl leading-none">Nysa</span>
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`group relative font-sans text-[12px] uppercase tracking-[0.28em] transition-colors ${
                    solid ? "text-plum-800/80 hover:text-plum-800" : "text-cream/75 hover:text-cream"
                  }`}
                >
                  {l.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-gold transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={`tel:+91${contact.phone}`}
              data-magnetic
              className={`hidden rounded-full border px-5 py-2.5 font-sans text-[12px] uppercase tracking-[0.22em] transition-colors sm:inline-block ${
                solid
                  ? "border-plum-800 bg-plum-800 text-cream hover:bg-berry"
                  : "border-gold/60 text-gold-light hover:bg-gold hover:text-plum-950"
              }`}
            >
              Book · {contact.phone}
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className={`relative h-10 w-10 lg:hidden ${solid ? "text-plum-800" : "text-gold-light"}`}
            >
              <span className={`absolute left-2 right-2 h-px bg-current transition-all duration-500 ${open ? "top-1/2 rotate-45" : "top-[40%]"}`} />
              <span className={`absolute left-2 right-2 h-px bg-current transition-all duration-500 ${open ? "top-1/2 -rotate-45" : "top-[60%]"}`} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-plum-950 px-8 pb-10 pt-28 transition-[clip-path] duration-[900ms] ease-silk lg:hidden ${
          open ? "[clip-path:circle(150%_at_90%_5%)]" : "pointer-events-none [clip-path:circle(0%_at_90%_5%)]"
        }`}
      >
        <ul className="space-y-3">
          {links.map((l, i) => (
            <li key={l.href} className="overflow-hidden">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${200 + i * 70}ms` : "0ms" }}
                className={`block font-display text-5xl italic text-cream transition-transform duration-700 ease-silk ${open ? "translate-y-0" : "translate-y-full"}`}
              >
                <span className="mr-4 align-middle font-sans text-xs not-italic text-gold">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="space-y-1 font-sans text-sm text-cream/60">
          <a href={`tel:+91${contact.phone}`} className="block text-2xl text-gold-light">{contact.phoneDisplay}</a>
          <p>{contact.hours} · Chanda Nagar</p>
        </div>
      </div>
    </>
  );
}
