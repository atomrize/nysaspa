import { contact } from "@/lib/content";

export default function WhatsAppFab() {
  return (
    <a
      href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hi Nysa, I'd like to book a session.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Nysa on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-plum-800 p-2 pr-2 text-cream shadow-xl shadow-plum-950/30 transition-all duration-500 hover:pr-5"
    >
      <span className="relative grid h-11 w-11 place-items-center rounded-full bg-gold text-plum-950">
        <span className="absolute inset-0 rounded-full bg-gold/60 [animation:breathe_2.8s_ease-in-out_infinite]" />
        <svg viewBox="0 0 24 24" className="relative h-5 w-5" fill="currentColor" aria-hidden>
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3Z" />
        </svg>
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap font-sans text-[11px] uppercase tracking-[0.25em] transition-all duration-500 group-hover:max-w-40">
        Book on WhatsApp
      </span>
    </a>
  );
}
