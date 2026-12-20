// Barrito — mascota original de La Quincena.
// Alcancía de barro con banda de grecas (como las de Mitla) y ranura con filo dorado.
// Estados: normal (seguro), feliz, wow (sorprendido), triste.

const C = {
  barro: '#EC8A8E',     // rosa principal
  barroOsc: '#C65E68',  // rosa oscuro (orejas, patas)
  brillo: '#F8B9BB',
  tinta: '#3A1E22',
  oro: '#E3B04B',
  oroOsc: '#A8791E',
  trompa: '#F9CBC6',
  banda: '#1E6B52',     // banda verde con grecas doradas
};

function OjoAbierto({ x, grande = false }) {
  const r = grande ? 10 : 9;
  return (
    <g>
      <ellipse cx={x} cy="86" rx={r} ry={r + 1} fill="#fff" stroke={C.tinta} strokeWidth="3" />
      <circle cx={x + 1.5} cy="87.5" r={grande ? 5.8 : 5.2} fill={C.tinta} />
      <circle cx={x + 3.5} cy="84.5" r="2" fill="#fff" />
    </g>
  );
}

function Ojos({ mood }) {
  if (mood === 'feliz') {
    return (
      <g>
        <OjoAbierto x={77} grande />
        <OjoAbierto x={123} grande />
        <path d="M65 68 Q77 60 89 66" stroke={C.tinta} strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <path d="M135 68 Q123 60 111 66" stroke={C.tinta} strokeWidth="4.5" fill="none" strokeLinecap="round" />
        {/* destello */}
        <path d="M150 62 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 z" fill="#fff" opacity=".9" />
      </g>
    );
  }
  if (mood === 'wow') {
    return (
      <g>
        <circle cx="77" cy="85" r="11" fill="#fff" stroke={C.tinta} strokeWidth="3.5" />
        <circle cx="123" cy="85" r="11" fill="#fff" stroke={C.tinta} strokeWidth="3.5" />
        <circle cx="77" cy="86" r="4.5" fill={C.tinta} />
        <circle cx="123" cy="86" r="4.5" fill={C.tinta} />
        <path d="M64 63 L88 59" stroke={C.tinta} strokeWidth="4.5" strokeLinecap="round" />
        <path d="M136 63 L112 59" stroke={C.tinta} strokeWidth="4.5" strokeLinecap="round" />
      </g>
    );
  }
  if (mood === 'triste') {
    return (
      <g>
        <ellipse cx="77" cy="88" rx="5" ry="5.5" fill={C.tinta} />
        <ellipse cx="123" cy="88" rx="5" ry="5.5" fill={C.tinta} />
        <path d="M66 74 L88 79" stroke={C.tinta} strokeWidth="4.5" strokeLinecap="round" />
        <path d="M134 74 L112 79" stroke={C.tinta} strokeWidth="4.5" strokeLinecap="round" />
        <path d="M70 96 q-4 9 0 11 q4 -2 0 -11z" fill="#5AB4E8" />
      </g>
    );
  }
  // normal: ojos abiertos y seguros
  return (
    <g>
      <OjoAbierto x={77} />
      <OjoAbierto x={123} />
      <path d="M66 70 Q77 64 88 69" stroke={C.tinta} strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M134 70 Q123 64 112 69" stroke={C.tinta} strokeWidth="4.5" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Boca({ mood }) {
  if (mood === 'feliz') return <g><path d="M86 130 Q100 147 116 130 Z" fill={C.tinta} /><path d="M93 138 Q100 143 108 138" fill="#E86A7A" /></g>;
  if (mood === 'wow') return <ellipse cx="100" cy="136" rx="6" ry="7" fill={C.tinta} />;
  if (mood === 'triste') return <path d="M90 138 Q100 130 110 138" stroke={C.tinta} strokeWidth="4.5" fill="none" strokeLinecap="round" />;
  return <path d="M92 133 Q104 139 113 130" stroke={C.tinta} strokeWidth="4.5" fill="none" strokeLinecap="round" />;
}

export default function Barrito({ mood = 'normal', size = 120, className = '', moneda = true }) {
  const id = `b${size}${mood}`;
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} role="img" aria-label="Barrito, la alcancía">
      <defs>
        <clipPath id={`cuerpo-${id}`}>
          <circle cx="100" cy="106" r="70" />
        </clipPath>
        {/* greca escalonada */}
        <pattern id={`greca-${id}`} width="20" height="16" patternUnits="userSpaceOnUse">
          <path d="M2 13 V3 H12 V9 H7 V7 M12 13 H18 V3" stroke={C.oro} strokeWidth="2.2" fill="none" strokeLinecap="square" />
        </pattern>
      </defs>

      <ellipse cx="100" cy="190" rx="58" ry="6" fill={C.tinta} opacity=".14" />

      {/* cola */}
      <path d="M166 112 q14 -2 13 -13 q-1 -8 -9 -5 q-6 3 0 8" stroke={C.barroOsc} strokeWidth="5" fill="none" strokeLinecap="round" />

      {/* patas */}
      <rect x="58" y="158" width="24" height="28" rx="7" fill={C.barroOsc} />
      <rect x="118" y="158" width="24" height="28" rx="7" fill={C.barroOsc} />
      <rect x="58" y="180" width="24" height="6" rx="3" fill={C.tinta} />
      <rect x="118" y="180" width="24" height="6" rx="3" fill={C.tinta} />

      {/* orejas */}
      <path d="M46 60 L42 22 L80 42 Z" fill={C.barro} stroke={C.tinta} strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M50 52 L48 33 L66 43 Z" fill={C.barroOsc} />
      <path d="M154 60 L158 22 L120 42 Z" fill={C.barro} stroke={C.tinta} strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M150 52 L152 33 L134 43 Z" fill={C.barroOsc} />

      {/* moneda entrando a la ranura */}
      {moneda && (
        <g>
          <circle cx="100" cy="20" r="14" fill={C.oro} stroke={C.oroOsc} strokeWidth="3" />
          <circle cx="100" cy="20" r="9" fill="none" stroke={C.oroOsc} strokeWidth="1.5" opacity=".6" />
          <text x="100" y="26" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="16" fill={C.oroOsc}>$</text>
        </g>
      )}

      {/* cuerpo */}
      <circle cx="100" cy="106" r="70" fill={C.barro} />
      <g clipPath={`url(#cuerpo-${id})`}>
        <rect x="20" y="146" width="160" height="22" fill={C.banda} />
        <rect x="20" y="149" width="160" height="16" fill={`url(#greca-${id})`} />
        <rect x="20" y="146" width="160" height="2.5" fill={C.oro} />
        <rect x="20" y="165.5" width="160" height="2.5" fill={C.oro} />
      </g>
      <path d="M46 78 Q56 50 86 40" stroke={C.brillo} strokeWidth="6" fill="none" strokeLinecap="round" opacity=".8" />
      <circle cx="100" cy="106" r="70" fill="none" stroke={C.tinta} strokeWidth="5" />

      {/* ranura con filo dorado */}
      <rect x="80" y="30" width="40" height="11" rx="5.5" fill={C.oro} />
      <rect x="84" y="33" width="32" height="5" rx="2.5" fill={C.tinta} />

      <Ojos mood={mood} />

      {/* trompa */}
      <ellipse cx="100" cy="113" rx="23" ry="15" fill={C.trompa} stroke={C.tinta} strokeWidth="4" />
      <ellipse cx="92" cy="113" rx="3.6" ry="5.5" fill={C.barroOsc} />
      <ellipse cx="108" cy="113" rx="3.6" ry="5.5" fill={C.barroOsc} />

      <Boca mood={mood} />

      {/* cadena dorada con medallón de peso */}
      <path d="M42 134 Q100 176 158 134" stroke={C.oroOsc} strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M42 134 Q100 176 158 134" stroke={C.oro} strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray="5 3" />
      <circle cx="100" cy="158" r="13" fill={C.oro} stroke={C.oroOsc} strokeWidth="3" />
      <circle cx="100" cy="158" r="8.5" fill="none" stroke={C.oroOsc} strokeWidth="1.4" opacity=".7" />
      <text x="100" y="164" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="15" fill={C.oroOsc}>$</text>
      <path d="M93 150 l3 -3" stroke="#FFF3D1" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
