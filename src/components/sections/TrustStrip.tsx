import { Container } from "@/components/ui/Container";
import { siteCopy } from "@/content/copy";

export function TrustStrip() {
  return (
    <section aria-label="Vrednosti" className="border-y border-[var(--color-stone-300)]/50 bg-[var(--color-cream-100)]/60 py-10">
      <Container>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteCopy.trust.map((item, i) => (
            <li key={item.title} className="relative pl-5">
              <span
                aria-hidden
                className="absolute left-0 top-1.5 inline-flex h-3 w-3 items-center justify-center rounded-full bg-[var(--color-gold-500)] text-[10px] text-[var(--color-charcoal-900)]"
              />
              <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-bronze-600)]">
                0{i + 1}
              </span>
              <p className="mt-1 text-base font-medium text-[var(--color-charcoal-900)]">
                {item.title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--color-charcoal-800)]/70">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
