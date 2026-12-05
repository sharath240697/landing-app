export function DawnPanorama() {
  return (
    <svg
      className="scene"
      viewBox="0 0 1200 500"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Dawn over Nandi Hills: a granite dome above a sea of mist, a temple at its foot and rivers flowing from its slopes"
    >
      <defs>
        <linearGradient id="nandi-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--sky3)" />
          <stop offset="0.55" stopColor="var(--sky2)" />
          <stop offset="1" stopColor="var(--sky1)" />
        </linearGradient>
        <linearGradient id="nandi-dome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--hill1)" />
          <stop offset="1" stopColor="var(--hill3)" />
        </linearGradient>
        <radialGradient id="nandi-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="var(--sun)" stopOpacity={0.55} />
          <stop offset="1" stopColor="var(--sun)" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="nandi-fog" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--mist)" stopOpacity={0} />
          <stop offset="0.5" stopColor="var(--mist)" stopOpacity={0.85} />
          <stop offset="1" stopColor="var(--mist)" stopOpacity={0.95} />
        </linearGradient>
      </defs>
      <rect width="1200" height="500" fill="url(#nandi-sky)" />
      <circle cx="900" cy="250" r="190" fill="url(#nandi-glow)" />
      <circle cx="900" cy="250" r="44" style={{ fill: 'var(--sun)' }} />
      <path
        d="M0 330 C120 300 210 312 300 296 C380 282 430 300 520 292 L520 500 L0 500Z"
        style={{ fill: 'var(--hill1)' }}
        opacity={0.55}
      />
      <path
        d="M760 318 C860 296 980 300 1060 286 C1120 276 1170 288 1200 284 L1200 500 L760 500Z"
        style={{ fill: 'var(--hill1)' }}
        opacity={0.5}
      />
      <path
        d="M210 420 C300 300 380 190 520 150 C600 128 680 134 760 170 C880 224 960 330 1030 420Z"
        fill="url(#nandi-dome)"
      />
      <path
        d="M520 150 C600 128 680 134 760 170 C700 160 620 158 560 176 C520 188 490 210 470 232 C480 196 495 170 520 150Z"
        fill="#fff"
        opacity={0.18}
      />
      <g style={{ fill: 'var(--hill3)' }} opacity={0.9}>
        <path d="M600 140 l8 -18 l8 18Z" />
        <rect x="598" y="140" width="20" height="10" />
        <path d="M640 136 h26 v14 h-26Z" />
        <path d="M644 136 l9 -12 l9 12Z" />
      </g>
      <g className="mist">
        <rect x="-80" y="330" width="1400" height="110" fill="url(#nandi-fog)" />
        <ellipse cx="300" cy="372" rx="260" ry="26" style={{ fill: 'var(--mist)' }} opacity={0.7} />
        <ellipse cx="880" cy="384" rx="300" ry="28" style={{ fill: 'var(--mist)' }} opacity={0.7} />
      </g>
      <rect y="420" width="1200" height="80" style={{ fill: 'var(--hill3)' }} />
      <g
        style={{ fill: 'none', stroke: 'var(--sky3)' }}
        strokeWidth={3}
        strokeLinecap="round"
        opacity={0.9}
      >
        <path d="M330 420 C300 450 240 462 150 470" />
        <path d="M620 420 C630 448 600 470 560 496" />
        <path d="M930 420 C980 446 1060 456 1180 462" />
      </g>
      <g style={{ fill: 'var(--brown)' }}>
        <rect x="150" y="380" width="120" height="40" />
        <path d="M168 380 L210 318 L252 380Z" />
        <path d="M186 352 h48 v8 h-48Z" opacity={0.6} />
        <rect x="200" y="300" width="20" height="18" />
        <circle cx="210" cy="296" r="6" />
        <rect x="282" y="396" width="34" height="24" rx="4" />
      </g>
      <g style={{ fill: 'none', stroke: 'var(--hill3)' }} strokeWidth={2.2} strokeLinecap="round">
        <path d="M420 110 q8 -8 16 0 q8 -8 16 0" />
        <path d="M470 86 q6 -6 12 0 q6 -6 12 0" />
        <path d="M1010 140 q7 -7 14 0 q7 -7 14 0" />
      </g>
    </svg>
  );
}
