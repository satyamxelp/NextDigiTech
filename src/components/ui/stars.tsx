import { Star } from "lucide-react";

/** A client's own rating out of 5. Half ratings fill half a star. */
export function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <span className={`flex items-center gap-0.5 text-amber-200 ${className}`} role="img" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className="relative inline-block size-4" aria-hidden>
          <Star className="absolute inset-0 size-4 opacity-30" />
          <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${Math.max(0, Math.min(1, rating - n + 1)) * 100}%` }}>
            <Star className="size-4 fill-current" />
          </span>
        </span>
      ))}
      <span aria-hidden className="ml-1.5 text-xs font-semibold text-white">{rating}</span>
    </span>
  );
}
