type Props = {
  items: readonly string[];
  durationSec?: number;
  inverted?: boolean;
};

export function Marquee({ items, durationSec = 40, inverted = false }: Props) {
  const repeated = [...items, ...items];
  const colors = inverted
    ? "bg-[var(--color-charcoal-900)] text-[var(--color-cream-100)]/85 border-y border-[var(--color-cream-100)]/10"
    : "bg-[var(--color-walnut-700)] text-[var(--color-cream-50)]/95 border-y border-[var(--color-walnut-700)]";

  return (
    <div
      aria-hidden
      className={`group/m relative overflow-hidden ${colors}`}
    >
      <div
        className="marquee flex w-max items-center gap-12 py-4 text-xs uppercase tracking-[0.32em] sm:py-5 sm:text-sm"
        style={{ animationDuration: `${durationSec}s` }}
      >
        {repeated.map((t, i) => (
          <span key={`${t}-${i}`} className="inline-flex items-center gap-12 whitespace-nowrap">
            <span>{t}</span>
            <span className="text-[var(--color-gold-400)]">✦</span>
          </span>
        ))}
      </div>
      {/* Edge fades */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24"
        style={{
          background: `linear-gradient(to right, ${
            inverted ? "rgba(26,23,20,1)" : "rgba(74,53,34,1)"
          }, transparent)`,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24"
        style={{
          background: `linear-gradient(to left, ${
            inverted ? "rgba(26,23,20,1)" : "rgba(74,53,34,1)"
          }, transparent)`,
        }}
      />
    </div>
  );
}
