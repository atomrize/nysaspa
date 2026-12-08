import Lotus from "./Lotus";
import { contact } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-plum-950 pt-20 text-cream/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 md:flex-row md:items-start md:justify-between md:px-10">
        <div className="flex items-center gap-3 text-gold-light">
          <Lotus className="w-12" />
          <div>
            <p className="font-script text-4xl leading-none">Nysa</p>
            <p className="font-sans text-[10px] uppercase tracking-[0.4em] text-gold/70">Beauty &amp; Wellness Spa</p>
          </div>
        </div>
        <nav className="grid grid-cols-2 gap-x-12 gap-y-3 font-sans text-[12px] uppercase tracking-[0.25em]">
          <a href="#philosophy" className="hover:text-gold-light">Philosophy</a>
          <a href="#services" className="hover:text-gold-light">Services</a>
          <a href="#space" className="hover:text-gold-light">The Space</a>
          <a href="#offer" className="hover:text-gold-light">Packages</a>
          <a href="#visit" className="hover:text-gold-light">Visit</a>
          <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">WhatsApp</a>
        </nav>
        <div className="font-sans text-sm leading-relaxed">
          {contact.addressLines.map((l) => <p key={l}>{l}</p>)}
          <p className="mt-2 text-gold-light">{contact.hours}</p>
        </div>
      </div>

      <p aria-hidden className="pointer-events-none mt-10 select-none text-center font-script leading-[0.8] text-transparent [-webkit-text-stroke:1px_rgba(201,161,74,0.35)] text-[clamp(8rem,30vw,26rem)]">
        Nysa
      </p>
      <div className="border-t border-cream/10 py-6 text-center font-sans text-[11px] uppercase tracking-[0.3em] text-cream/35">
        Nysa Beauty and Wellness Spa · Chanda Nagar, Hyderabad
      </div>
    </footer>
  );
}
