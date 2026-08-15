/**
 * Tasteproof design reminder: Neighbourhood Field Notes uses an editorial stamp
 * motif, with saffron signal color reserved for verification and primary action.
 */
export function TasteproofMark({ className = "" }: { className?: string }) {
  return (
    <img
      className={className}
      src="/manus-storage/tasteproof-mark_2db9c6f1.png"
      alt="Tasteproof"
    />
  );
}
