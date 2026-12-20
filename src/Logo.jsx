// Logo de La Quincena: cochinito rosa con una moneda entrando a la alcancía.
export default function Logo({ size = 36 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} role="img" aria-label="La Quincena" className="logo">
      <rect width="64" height="64" rx="16" fill="#FFF6EC" />
      <path d="M15 22 L13 9 L26 16 Z" fill="#EC8A8E" stroke="#3A1E22" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M49 22 L51 9 L38 16 Z" fill="#EC8A8E" stroke="#3A1E22" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="32" cy="12" r="7.5" fill="#E3B04B" stroke="#A8791E" strokeWidth="1.8" />
      <text x="32" y="15.6" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="9.5" fill="#A8791E">$</text>
      <circle cx="32" cy="36" r="21" fill="#EC8A8E" stroke="#3A1E22" strokeWidth="2.6" />
      <rect x="25" y="14.5" width="14" height="4.5" rx="2.2" fill="#E3B04B" />
      <rect x="27" y="15.8" width="10" height="2" rx="1" fill="#3A1E22" />
      <path d="M22 31 Q25.5 27.5 29 31 M35 31 Q38.5 27.5 42 31" stroke="#3A1E22" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <ellipse cx="32" cy="40" rx="8.5" ry="6" fill="#F9CBC6" stroke="#3A1E22" strokeWidth="2" />
      <ellipse cx="29" cy="40" rx="1.5" ry="2.3" fill="#C65E68" />
      <ellipse cx="35" cy="40" rx="1.5" ry="2.3" fill="#C65E68" />
      <path d="M28 49 Q32 52 36 49" stroke="#3A1E22" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}
