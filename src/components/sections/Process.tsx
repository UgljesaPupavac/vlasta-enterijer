import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteCopy } from "@/content/copy";

export function Process() {
  return (
    <section className="bg-[var(--color-cream-100)]/70 py-20 sm:py-28">
      <Container>
        <SectionHeading {...siteCopy.processHeading} />
        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {siteCopy.process.map((step) => (
            <li
              key={step.step}
              className="relative rounded-2xl bg-[var(--color-cream-50)] p-6 border border-[var(--color-stone-300)]/60"
            >
              <span className="absolute -top-3 left-6 inline-flex items-center justify-center rounded-full bg-[var(--color-walnut-700)] px-3 py-1 text-xs font-medium text-[var(--color-cream-50)]">
                {step.step}
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl text-[var(--color-charcoal-900)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-charcoal-800)]/75">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
