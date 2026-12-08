/** Nysa emblem: a meditating figure seated in a lotus under a gold arc (redrawn from the signboard). */
export default function LogoMark({ className = "", id = "nysa" }: { className?: string; id?: string }) {
  return (
    <svg viewBox="0 0 160 130" className={className} role="img" aria-label="Nysa lotus emblem">
      <defs>
        <linearGradient id={`${id}-petal`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e39ab4" />
          <stop offset="0.55" stopColor="#a8387f" />
          <stop offset="1" stopColor="#5e1a49" />
        </linearGradient>
        <linearGradient id={`${id}-petal-side`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c45a96" />
          <stop offset="1" stopColor="#4a1238" />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9c7a2c" />
          <stop offset="0.5" stopColor="#f3dc9c" />
          <stop offset="1" stopColor="#9c7a2c" />
        </linearGradient>
      </defs>

      {/* gold arc */}
      <path d="M22 72 A58 58 0 0 1 138 72" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="2.2" strokeLinecap="round" />

      {/* outer petals */}
      <path d="M80 104 C58 104 30 96 14 72 C40 68 66 80 80 104Z" fill={`url(#${id}-petal-side)`} />
      <path d="M80 104 C102 104 130 96 146 72 C120 68 94 80 80 104Z" fill={`url(#${id}-petal-side)`} />
      {/* inner petals */}
      <path d="M80 104 C60 96 44 74 44 46 C64 56 78 76 80 104Z" fill={`url(#${id}-petal)`} />
      <path d="M80 104 C100 96 116 74 116 46 C96 56 82 76 80 104Z" fill={`url(#${id}-petal)`} />
      {/* centre petal */}
      <path d="M80 22 C94 40 96 72 80 104 C64 72 66 40 80 22Z" fill={`url(#${id}-petal)`} />

      {/* meditating figure */}
      <g fill="#2b0d23">
        <circle cx="80" cy="40.5" r="2.4" />
        <ellipse cx="80" cy="49" rx="5.2" ry="6.2" />
        <path d="M80 56.5 C77 56.5 76 58.2 75.4 60 C71 60.8 68.6 63 68 67 L66.6 76.5 C62 79 58.2 81.4 58.6 85.6 C59.2 89.8 68 91.4 80 91.4 C92 91.4 100.8 89.8 101.4 85.6 C101.8 81.4 98 79 93.4 76.5 L92 67 C91.4 63 89 60.8 84.6 60 C84 58.2 83 56.5 80 56.5Z" />
      </g>
      {/* negative space between arms and waist */}
      <path d="M71.6 69 C71.4 73 71.6 77 72.6 80 L75 79.6 C74 76 73.6 72.5 71.6 69Z" fill="#a8387f" opacity="0.9" />
      <path d="M88.4 69 C88.6 73 88.4 77 87.4 80 L85 79.6 C86 76 86.4 72.5 88.4 69Z" fill="#a8387f" opacity="0.9" />
      {/* hands resting in lap */}
      <ellipse cx="80" cy="83.5" rx="5" ry="1.8" fill="#e39ab4" opacity="0.6" />

      {/* gold swoosh underneath */}
      <path d="M30 112 C56 104 104 104 130 112" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="2" strokeLinecap="round" />
      <path d="M50 120 C68 116 92 116 110 120" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}
