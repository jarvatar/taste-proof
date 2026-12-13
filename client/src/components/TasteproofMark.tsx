/** Tasteproof mark: a posted window placard with a check-in tick. */
export function TasteproofMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" role="img" aria-label="Tasteproof">
      <rect x="4" y="3" width="24" height="26" rx="3" fill="#FBFAF6" stroke="#15171A" strokeWidth="2.2" />
      <path d="M4 6a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v6H4z" fill="#15171A" />
      <path d="M10.5 19.5l3.8 3.6 7.2-8" fill="none" stroke="#17834A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
