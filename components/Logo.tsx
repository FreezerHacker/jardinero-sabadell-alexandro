// Marca Alexandro: brote de dos hojas saliendo de la tierra.
export function LogoMark({ className = "logo-mark" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="12" fill="#5B6B2B" />
      <path d="M24 38V22" stroke="#F4EBD0" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M24 25c-1-6-6-9.5-12-9 .5 6 4.5 9.5 12 9Z" fill="#E2A93B" />
      <path d="M24 22c.8-6.5 5.5-10.5 12.5-10.5-.3 7-5 11-12.5 10.5Z" fill="#E2A93B" />
      <path d="M13 38h22" stroke="#F4EBD0" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className={`logo ${inverted ? "logo-inverted" : ""}`}>
      <LogoMark />
      <span className="logo-text">
        <span className="logo-name">Alexandro</span>
        <span className="logo-sub">Jardinero en Sabadell</span>
      </span>
    </span>
  );
}
