export function ContourPattern({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 600"
      fill="none"
      className={`pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M-80 120 C 160 40, 320 260, 560 170 C 780 90, 960 220, 1280 90"
        stroke="url(#contourMint)"
        strokeWidth="1.25"
      />
      <path
        d="M-80 260 C 180 180, 380 390, 640 280 C 880 180, 1040 340, 1280 220"
        stroke="url(#contourMint)"
        strokeWidth="1"
      />
      <path
        d="M-80 420 C 210 340, 440 530, 720 410 C 960 310, 1100 470, 1300 370"
        stroke="url(#contourMint)"
        strokeWidth="1.25"
      />
      <circle cx="1040" cy="120" r="140" stroke="url(#contourMint)" strokeWidth="0.9" strokeDasharray="4 6" />
      <circle cx="140" cy="480" r="170" stroke="url(#contourMint)" strokeWidth="0.9" />
      <defs>
        <linearGradient id="contourMint" x1="0" y1="0" x2="1200" y2="600" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5CE1B8" stopOpacity="0.65" />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.25" />
          <stop offset="1" stopColor="#5CE1B8" stopOpacity="0.5" />
        </linearGradient>
      </defs>
    </svg>
  );
}
