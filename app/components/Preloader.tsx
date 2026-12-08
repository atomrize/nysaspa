import LogoMark from "./LogoMark";

/** Pure-CSS intro: lotus draws itself, wordmark fades in, curtain lifts. No JS needed. */
export default function Preloader() {
  return (
    <div aria-hidden className="preloader pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-plum-950">
      <div className="preloader-logo relative w-36">
        <span className="preloader-glow absolute inset-0 -z-10 rounded-full bg-berry/50 blur-3xl" />
        <LogoMark id="pre" className="w-full" />
      </div>
      <span className="preloader-word mt-4 font-script text-6xl text-gold-light">Nysa</span>
      <span className="preloader-sub mt-2 font-sans text-[10px] uppercase tracking-[0.5em] text-gold/70">Beauty &amp; Wellness Spa</span>
      <style>{`
        .preloader { animation: pre-lift 1s var(--ease-silk) 2.1s forwards; }
        .preloader-logo { opacity: 0; transform: scale(.7) translateY(12px); filter: blur(8px); animation: pre-bloom 1.3s var(--ease-silk) .1s forwards; }
        .preloader-glow { opacity: 0; animation: pre-glow 1.8s ease-out .4s forwards; }
        @keyframes pre-bloom { to { opacity: 1; transform: none; filter: blur(0); } }
        @keyframes pre-glow { 50% { opacity: 1; } to { opacity: .6; } }
        .preloader-word, .preloader-sub { opacity: 0; animation: pre-fade 1s var(--ease-silk) .9s forwards; }
        .preloader-sub { animation-delay: 1.15s; }
        @keyframes pre-fade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        @keyframes pre-lift { to { transform: translateY(-100%); visibility: hidden; } }
      `}</style>
    </div>
  );
}
