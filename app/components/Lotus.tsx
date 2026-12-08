export default function Lotus({ className = "", strokeWidth = 1.2 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path style={{ ["--len" as string]: 140 }} d="M60 8 C72 24 72 46 60 66 C48 46 48 24 60 8Z" />
      <path style={{ ["--len" as string]: 140 }} d="M60 66 C44 58 34 42 34 24 C48 30 58 44 60 66Z" />
      <path style={{ ["--len" as string]: 140 }} d="M60 66 C76 58 86 42 86 24 C72 30 62 44 60 66Z" />
      <path style={{ ["--len" as string]: 140 }} d="M60 66 C40 68 22 62 10 48 C30 44 48 52 60 66Z" />
      <path style={{ ["--len" as string]: 140 }} d="M60 66 C80 68 98 62 110 48 C90 44 72 52 60 66Z" />
      <path style={{ ["--len" as string]: 140 }} d="M22 74 C40 70 80 70 98 74" />
    </svg>
  );
}
