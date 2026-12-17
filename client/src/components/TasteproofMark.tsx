/** Tasteproof mark: a round wine sticker with a check-in tick. */
export function TasteproofMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" role="img" aria-label="Tasteproof">
      <defs>
        <radialGradient id="tp-gloss" cx="35%" cy="28%" r="75%"><stop offset="0" stopColor="#B53A5E" /><stop offset="1" stopColor="#6A1832" /></radialGradient>
      </defs>
      <circle cx="16" cy="16" r="14.5" fill="#FFFFFF" />
      <circle cx="16" cy="16" r="12.2" fill="url(#tp-gloss)" />
      <ellipse cx="12.5" cy="10" rx="6" ry="3.2" fill="#FFFFFF" opacity=".22" />
      <path d="M10.4 16.6l3.6 3.5 7.6-8.2" fill="none" stroke="#FFF6EC" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
