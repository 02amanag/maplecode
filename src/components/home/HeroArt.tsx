/** Abstract "AI core" illustration — orbital rings, nodes and a glowing core. */
export default function HeroArt({ className }: { className?: string }) {
  const nodes = [
    { cx: 250, cy: 70, r: 7 },
    { cx: 430, cy: 250, r: 6 },
    { cx: 250, cy: 430, r: 8 },
    { cx: 70, cy: 250, r: 6 },
  ];
  return (
    <svg viewBox="0 0 500 500" className={className} role="img" aria-label="AI engineering">
      <defs>
        <radialGradient id="core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7DB0FF" />
          <stop offset="45%" stopColor="#337BFF" />
          <stop offset="100%" stopColor="#0B3FA8" />
        </radialGradient>
        <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#337BFF" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
        <linearGradient id="ring2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#337BFF" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* soft backdrop */}
      <circle cx="250" cy="250" r="180" fill="url(#core)" opacity="0.10" filter="url(#glow)" />

      {/* orbit rings */}
      <g className="spin-slow" style={{ transformOrigin: "250px 250px" }}>
        <ellipse cx="250" cy="250" rx="200" ry="200" fill="none" stroke="url(#ring)" strokeWidth="1.5" strokeOpacity="0.5" />
        {nodes.map((n, i) => (
          <circle key={i} cx={n.cx} cy={n.cy} r={n.r} fill="url(#ring)" />
        ))}
      </g>
      <g className="spin-rev" style={{ transformOrigin: "250px 250px" }}>
        <ellipse cx="250" cy="250" rx="150" ry="150" fill="none" stroke="url(#ring2)" strokeWidth="1.5" strokeOpacity="0.55" />
        <circle cx="250" cy="100" r="6" fill="url(#ring2)" />
        <circle cx="250" cy="400" r="5" fill="url(#ring2)" />
        <circle cx="400" cy="250" r="5" fill="#06B6D4" />
      </g>
      <ellipse cx="250" cy="250" rx="110" ry="110" fill="none" stroke="url(#ring)" strokeWidth="1" strokeDasharray="3 7" strokeOpacity="0.45" />

      {/* connecting filaments */}
      <g stroke="url(#ring)" strokeWidth="1" strokeOpacity="0.3">
        <path d="M250 110 L250 195" />
        <path d="M390 250 L305 250" />
        <path d="M250 390 L250 305" />
        <path d="M110 250 L195 250" />
      </g>

      {/* glowing core */}
      <circle className="pulse-orb" cx="250" cy="250" r="58" fill="url(#core)" filter="url(#glow)" style={{ transformOrigin: "250px 250px" }} />
      <circle cx="250" cy="250" r="58" fill="url(#core)" />
      <circle cx="232" cy="232" r="16" fill="#fff" opacity="0.35" />
    </svg>
  );
}
