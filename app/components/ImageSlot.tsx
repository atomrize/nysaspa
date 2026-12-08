import Image from "next/image";
import { images, type ImageKey } from "@/lib/content";

/**
 * Renders the image for a slot, or a styled placeholder naming the slot
 * until the real photo is dropped in (see IMAGE_PROMPTS.md).
 */
export default function ImageSlot({
  slot,
  className = "",
  sizes = "100vw",
  preload = false,
  tone = "light",
}: {
  slot: ImageKey;
  className?: string;
  sizes?: string;
  preload?: boolean;
  tone?: "light" | "dark";
}) {
  const img = images[slot];
  if (img.src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={img.src} alt={img.alt} fill sizes={sizes} preload={preload} className="object-cover" />
      </div>
    );
  }
  const dark = tone === "dark";
  return (
    <div
      role="img"
      aria-label={img.alt}
      className={`relative overflow-hidden ${className} ${
        dark
          ? "bg-[radial-gradient(120%_90%_at_30%_20%,#7a2a5f_0%,#3a0f2e_55%,#1a0815_100%)]"
          : "bg-[radial-gradient(120%_90%_at_30%_20%,#fbe9ef_0%,#efd3b8_55%,#d9b98a_100%)]"
      }`}
    >
      <svg viewBox="0 0 100 100" className={`absolute left-1/2 top-1/2 w-1/3 max-w-40 -translate-x-1/2 -translate-y-1/2 ${dark ? "text-gold/40" : "text-plum-700/25"}`} fill="none" stroke="currentColor" strokeWidth="0.8">
        <path d="M50 18 C60 34 60 52 50 70 C40 52 40 34 50 18Z" />
        <path d="M50 70 C36 62 26 48 24 34 C38 38 47 50 50 70Z" />
        <path d="M50 70 C64 62 74 48 76 34 C62 38 53 50 50 70Z" />
        <path d="M50 70 C34 70 20 64 12 54 C28 52 42 58 50 70Z" />
        <path d="M50 70 C66 70 80 64 88 54 C72 52 58 58 50 70Z" />
      </svg>
      <span className={`absolute bottom-3 left-3 rounded-full px-3 py-1 font-sans text-[10px] uppercase tracking-[0.25em] backdrop-blur ${dark ? "bg-white/10 text-gold-light/80" : "bg-white/50 text-plum-800/70"}`}>
        image · {slot}
      </span>
      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,transparent_30%,rgba(255,255,255,0.18)_50%,transparent_70%)] [animation:slot-shimmer_3.5s_ease-in-out_infinite]" />
    </div>
  );
}
