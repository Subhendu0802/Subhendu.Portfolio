type LogoProps = {
  size?: number
  className?: string
}

export default function Logo({ size = 36, className = '' }: LogoProps) {
  return (
    <svg
      className={`logo ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="logo-bg" x1="8" y1="6" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0f172a" />
          <stop offset="1" stopColor="#0a0e14" />
        </linearGradient>
        <linearGradient id="logo-flow" x1="10" y1="24" x2="38" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#818cf8" />
        </linearGradient>
        <linearGradient id="logo-glow" x1="24" y1="8" x2="24" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22d3ee" stopOpacity="0.35" />
          <stop offset="1" stopColor="#818cf8" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#logo-bg)" />
      <rect
        x="2.75"
        y="2.75"
        width="42.5"
        height="42.5"
        rx="11.25"
        stroke="url(#logo-flow)"
        strokeWidth="1.5"
        strokeOpacity="0.55"
      />
      <ellipse cx="24" cy="24" rx="14" ry="10" fill="url(#logo-glow)" />

      {/* Pipeline: source → transform → warehouse */}
      <path
        d="M12 24 H18 M30 24 H36"
        stroke="url(#logo-flow)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M21 24 L24 21 L27 24 L24 27 Z"
        fill="#22d3ee"
        fillOpacity="0.9"
      />

      {/* Source node */}
      <circle cx="10" cy="24" r="3.5" fill="#0a0e14" stroke="#22d3ee" strokeWidth="2" />
      <circle cx="10" cy="24" r="1.2" fill="#22d3ee" />

      {/* Warehouse layers */}
      <ellipse cx="38" cy="21" rx="4.5" ry="1.6" fill="#818cf8" fillOpacity="0.35" />
      <ellipse cx="38" cy="24" rx="4.5" ry="1.6" fill="#818cf8" fillOpacity="0.55" />
      <ellipse cx="38" cy="27" rx="4.5" ry="1.6" fill="#818cf8" fillOpacity="0.85" />

      {/* Flow arrows */}
      <path d="M16.5 24 L19 22.5 V25.5 Z" fill="#22d3ee" />
      <path d="M31.5 24 L34 22.5 V25.5 Z" fill="#818cf8" />
    </svg>
  )
}
