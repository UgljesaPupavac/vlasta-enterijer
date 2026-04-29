import { siteCopy } from "@/content/copy";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  const color = inverted ? "text-[var(--color-cream-50)]" : "text-[var(--color-charcoal-900)]";
  const accent = inverted ? "text-[var(--color-gold-400)]" : "text-[var(--color-gold-500)]";
  const subColor = inverted ? "text-[var(--color-cream-100)]/70" : "text-[var(--color-bronze-600)]/80";
  return (
    <a
      href="#top"
      className={`group inline-flex flex-col leading-none ${color}`}
      aria-label="Ambiento — početna"
    >
      <span className="inline-flex items-baseline gap-1">
        <span className="font-[family-name:var(--font-display)] text-[1.6rem] tracking-tight sm:text-[1.75rem]">
          {siteCopy.brand}
        </span>
        <span className={`text-2xl leading-none ${accent}`}>·</span>
      </span>
      <span className={`mt-1 text-[10px] uppercase tracking-[0.28em] ${subColor}`}>
        Atelijer enterijera
      </span>
    </a>
  );
}
