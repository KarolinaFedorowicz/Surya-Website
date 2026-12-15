/**
 * Five stars, filled to the rating (partial fill for averages like 4.7).
 * Gold on the light ground, like the other rules. Decorative: the caller
 * always prints the number beside it, so the stars are aria-hidden.
 *
 * NOT `inline-block`: globals.css defines --spacing-block, so in this project
 * Tailwind also reads `inline-block` as an inline-size utility (24px wide).
 */
export default function Stars({
  rating,
  className = "",
}: {
  rating: number;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex whitespace-nowrap leading-none tracking-[0.1em] ${className}`}
    >
      <span className="text-gilded-gold/35">★★★★★</span>
      <span
        className="text-gilded-gold absolute inset-0 overflow-hidden whitespace-nowrap"
        style={{ width: `${pct}%` }}
      >
        ★★★★★
      </span>
    </span>
  );
}
