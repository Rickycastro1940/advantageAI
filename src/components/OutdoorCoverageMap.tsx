export function OutdoorCoverageMap({ className }: { className?: string }) {
  const label = {
    fill: "#eef7f0",
    fontFamily: "Sora Variable, sans-serif",
    fontSize: 14,
    fontWeight: 600,
  } as const;

  return (
    <svg className={className} viewBox="0 0 520 300" aria-hidden="true" focusable="false">
      <rect width="520" height="300" rx="18" fill="#0a110d" />
      <text x="24" y="32" fill="#86efac" fontFamily="Sora Variable, sans-serif" fontSize="11" fontWeight="700" letterSpacing="1.6">
        MIAMI-DADE AND BROWARD
      </text>
      <text x="496" y="32" textAnchor="end" fill="#8fa596" fontFamily="Sora Variable, sans-serif" fontSize="12">
        Atlantic
      </text>

      <path
        d="M230 48c34-8 62 8 68 34l10 42c8 32 4 58-12 84l-18 40c-16 24-46 32-68 22l-26-18c-18-32-24-78-12-124 8-32 26-72 58-80z"
        fill="#143024"
        stroke="#4ade80"
        strokeOpacity="0.5"
        strokeWidth="1.5"
      />
      <path
        d="M352 138c14-4 26 8 24 26-2 20-16 34-32 28-14-4-18-22-12-38 4-10 12-14 20-16z"
        fill="#143024"
        stroke="#4ade80"
        strokeOpacity="0.5"
        strokeWidth="1.5"
      />

      <path d="M248 70v168" stroke="#4ade80" strokeWidth="2" strokeDasharray="5 5" />
      <text x="256" y="96" fill="#86efac" fontFamily="Sora Variable, sans-serif" fontSize="11" fontWeight="700" letterSpacing="0.6">
        I-95
      </text>

      <g>
        <circle cx="258" cy="74" r="5" fill="#4ade80" />
        <path d="M168 74h84" stroke="#4ade80" strokeOpacity="0.4" />
        <text x="160" y="78" textAnchor="end" {...label}>Fort Lauderdale</text>

        <circle cx="246" cy="122" r="5" fill="#4ade80" />
        <path d="M168 122h72" stroke="#4ade80" strokeOpacity="0.4" />
        <text x="160" y="126" textAnchor="end" {...label}>Wynwood</text>

        <circle cx="252" cy="164" r="5" fill="#4ade80" />
        <path d="M168 164h78" stroke="#4ade80" strokeOpacity="0.4" />
        <text x="160" y="168" textAnchor="end" {...label}>Downtown Miami</text>

        <circle cx="244" cy="202" r="5" fill="#4ade80" />
        <path d="M168 202h70" stroke="#4ade80" strokeOpacity="0.4" />
        <text x="160" y="206" textAnchor="end" {...label}>Brickell</text>

        <circle cx="360" cy="164" r="5" fill="#4ade80" />
        <path d="M366 164h28" stroke="#4ade80" strokeOpacity="0.4" />
        <text x="402" y="168" {...label}>South Beach</text>
      </g>
    </svg>
  );
}
