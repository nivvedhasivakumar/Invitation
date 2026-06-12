export default function Monogram({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Outer decorative ring */}
      <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" />
      
      {/* Inner solid ring */}
      <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="1.5" />
      
      {/* Elegant NS Typography */}
      <text x="40" y="65" fontFamily="var(--font-serif)" fontSize="48" fill="currentColor" textAnchor="middle" fontStyle="italic">N</text>
      <text x="60" y="65" fontFamily="var(--font-serif)" fontSize="48" fill="currentColor" textAnchor="middle" fontStyle="italic">S</text>
    </svg>
  );
}
