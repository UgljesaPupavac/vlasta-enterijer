import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteCopy } from "@/content/copy";

export function MouldingsPanels() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading {...siteCopy.mouldingsHeading} />
        <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {siteCopy.mouldings.map((m, i) => (
            <article key={m.name} className="border-t border-[var(--color-walnut-700)]/15 pt-6">
              <span className="text-xs uppercase tracking-[0.22em] text-[var(--color-bronze-600)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl text-[var(--color-charcoal-900)]">
                {m.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-charcoal-800)]/75">
                {m.text}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
