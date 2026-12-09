const face = "Sora Variable, sans-serif";

function Mark({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path d="M24 4 44 22v9L24 13 4 31v-9z" fill="#4ade80" />
      <path d="M24 19 44 37v9L24 28 4 46v-9z" fill="#22a65a" />
    </g>
  );
}

export function BillboardDrawing() {
  return (
    <svg viewBox="0 0 320 170" role="img" aria-label="Line drawing of a billboard showing Advantage AI Solutions.">
      <rect width="320" height="170" fill="#0a110d" />
      <rect x="0" y="146" width="320" height="24" fill="#101813" />
      <path d="M0 158h320" stroke="#4ade80" strokeOpacity=".35" strokeDasharray="14 12" />
      <rect x="100" y="86" width="9" height="60" fill="#22a65a" opacity=".7" />
      <rect x="211" y="86" width="9" height="60" fill="#22a65a" opacity=".7" />
      <rect x="40" y="18" width="240" height="72" rx="6" fill="#070b09" stroke="#4ade80" strokeWidth="2" />
      <Mark transform="translate(54,30) scale(0.82)" />
      <text x="104" y="50" fontFamily={face} fontSize="18" fontWeight="700" fill="#eef7f0">Advantage AI</text>
      <text x="104" y="70" fontFamily={face} fontSize="12" fontWeight="600" letterSpacing="2.2" fill="#86efac">SOLUTIONS</text>
      <rect x="40" y="10" width="240" height="4" rx="2" fill="#4ade80" opacity=".5" />
    </svg>
  );
}

export function BusBenchDrawing() {
  return (
    <svg viewBox="0 0 320 170" role="img" aria-label="Line drawing of a bus bench showing Advantage AI Solutions.">
      <rect width="320" height="170" fill="#0a110d" />
      <rect x="0" y="138" width="320" height="32" fill="#101813" />
      <path d="M0 138h320" stroke="#4ade80" strokeOpacity=".35" />
      <rect x="56" y="52" width="208" height="50" rx="5" fill="#070b09" stroke="#4ade80" strokeWidth="2" />
      <Mark transform="translate(66,58) scale(0.62)" />
      <text x="104" y="74" fontFamily={face} fontSize="14" fontWeight="700" fill="#eef7f0">Advantage AI</text>
      <text x="104" y="90" fontFamily={face} fontSize="9" fontWeight="600" letterSpacing="1.6" fill="#86efac">SOLUTIONS</text>
      <rect x="232" y="68" width="20" height="20" rx="3" fill="none" stroke="#86efac" strokeWidth="2" />
      <path d="M237 73h4v4h-4zM243 79h4v4h-4zM237 83h4" stroke="#86efac" strokeWidth="2" fill="none" />
      <rect x="56" y="108" width="208" height="9" rx="3" fill="#22a65a" />
      <rect x="72" y="117" width="8" height="21" fill="#22a65a" opacity=".7" />
      <rect x="240" y="117" width="8" height="21" fill="#22a65a" opacity=".7" />
      <rect x="152" y="117" width="8" height="21" fill="#22a65a" opacity=".7" />
    </svg>
  );
}

export function BuildingDrawing() {
  return (
    <svg viewBox="0 0 320 170" role="img" aria-label="Line drawing of a building display showing Advantage AI Solutions.">
      <rect width="320" height="170" fill="#0a110d" />
      <rect x="0" y="152" width="320" height="18" fill="#101813" />
      <rect x="30" y="64" width="64" height="88" fill="#101813" stroke="#4ade80" strokeOpacity=".35" />
      <rect x="106" y="8" width="150" height="144" fill="#101813" stroke="#4ade80" strokeWidth="2" />
      <rect x="118" y="20" width="126" height="78" rx="4" fill="#070b09" stroke="#4ade80" strokeWidth="2" />
      <Mark transform="translate(158,26) scale(0.72)" />
      <text x="181" y="74" textAnchor="middle" fontFamily={face} fontSize="13" fontWeight="700" fill="#eef7f0">Advantage AI</text>
      <text x="181" y="90" textAnchor="middle" fontFamily={face} fontSize="9" fontWeight="600" letterSpacing="1.8" fill="#86efac">SOLUTIONS</text>
      <g fill="#4ade80" opacity=".28">
        <rect x="118" y="108" width="16" height="10" />
        <rect x="144" y="108" width="16" height="10" />
        <rect x="170" y="108" width="16" height="10" />
        <rect x="196" y="108" width="16" height="10" />
        <rect x="222" y="108" width="16" height="10" />
        <rect x="118" y="126" width="16" height="10" />
        <rect x="144" y="126" width="16" height="10" />
        <rect x="170" y="126" width="16" height="10" />
        <rect x="196" y="126" width="16" height="10" />
        <rect x="222" y="126" width="16" height="10" />
        <rect x="42" y="76" width="12" height="9" />
        <rect x="70" y="76" width="12" height="9" />
        <rect x="42" y="96" width="12" height="9" />
        <rect x="70" y="96" width="12" height="9" />
        <rect x="42" y="116" width="12" height="9" />
        <rect x="70" y="116" width="12" height="9" />
      </g>
    </svg>
  );
}
