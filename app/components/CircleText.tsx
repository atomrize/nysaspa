/** Text set on a rotating circle, used for badges. */
export default function CircleText({ text, className = "", id }: { text: string; className?: string; id: string }) {
  return (
    <svg viewBox="0 0 200 200" className={`spin-slow ${className}`} aria-hidden>
      <defs>
        <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <text className="fill-current font-sans text-[13px] uppercase tracking-[0.32em]">
        <textPath href={`#${id}`}>{text}</textPath>
      </text>
    </svg>
  );
}
