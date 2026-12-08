import ImageSlot from "./ImageSlot";
import CircleText from "./CircleText";
import { contact } from "@/lib/content";

export default function Offer() {
  const msg = encodeURIComponent("Hi Nysa, I'd like to know about your monthly packages (20% off).");
  return (
    <section id="offer" className="relative overflow-hidden bg-[linear-gradient(160deg,#f8e3ea_0%,#f3d9e1_40%,#efdcc2_100%)] py-28 md:py-36">
      <div className="pointer-events-none absolute -right-40 top-1/2 h-[40rem] w-[40rem] -translate-y-1/2 rounded-full border border-berry/10" />
      <div className="pointer-events-none absolute -right-20 top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full border border-berry/10" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 md:px-10 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <div className="arch-reveal">
            <ImageSlot slot="offer" sizes="(min-width:1024px) 40vw, 90vw" className="aspect-[4/5] rounded-t-full" />
          </div>
          <div className="absolute -right-4 -top-6 grid h-40 w-40 place-items-center rounded-full bg-plum-800 text-gold-light shadow-2xl shadow-plum-900/30 md:-right-10 md:h-48 md:w-48">
            <CircleText id="offer-badge" text="Monthly packages · Monthly packages · " className="absolute inset-2" />
            <span className="font-display text-4xl italic">-20%</span>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="reveal mb-6 flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.45em] text-berry">
            <span className="h-px w-10 bg-berry/50" /> Make it a habit
          </p>
          <h2 className="reveal font-display leading-[0.9] text-plum-800">
            <span className="block text-[clamp(1.6rem,3vw,2.4rem)] italic">Flat</span>
            <span className="block text-[clamp(7rem,16vw,12rem)] font-medium tracking-tight foil">20%</span>
            <span className="block text-[clamp(2rem,4vw,3.4rem)]">off every monthly package</span>
          </h2>
          <p className="reveal mt-8 max-w-md font-sans leading-relaxed text-ink/70">
            Wellness works best when it is regular. Book a monthly package and every session costs you less, so your weekly hour of calm becomes a ritual you keep.
          </p>
          <a
            href={`https://wa.me/${contact.whatsapp}?text=${msg}`}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            className="reveal group mt-10 inline-flex items-center gap-4 rounded-full bg-plum-800 py-2 pl-8 pr-2 font-sans text-[12px] uppercase tracking-[0.28em] text-cream transition-colors hover:bg-berry"
          >
            Ask about packages
            <span className="grid h-11 w-11 place-items-center rounded-full bg-gold text-plum-950 transition-transform duration-500 group-hover:rotate-45">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
