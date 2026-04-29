import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";
import { siteCopy } from "@/content/copy";
import { serviceGroups } from "@/content/services";

export function ServicesOverview() {
  return (
    <section id="usluge" className="py-20 sm:py-28">
      <Container>
        <SectionHeading {...siteCopy.servicesHeading} />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {serviceGroups.map((s, idx) => (
            <article
              key={s.id}
              id={s.id}
              className="group relative flex flex-col gap-5 rounded-3xl border border-[var(--color-stone-300)]/60 bg-[var(--color-cream-50)] p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-walnut-700)]/30 hover:shadow-[0_20px_50px_-25px_rgba(74,53,34,0.35)]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.22em] text-[var(--color-bronze-600)]">
                  {String(idx + 1).padStart(2, "0")} / {String(serviceGroups.length).padStart(2, "0")}
                </span>
                <span aria-hidden className="h-px w-16 bg-[var(--color-stone-300)]" />
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl text-[var(--color-charcoal-900)]">
                {s.name}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--color-charcoal-800)]/75">
                {s.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {s.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <div className="mt-2">
                <ButtonLink href="#kontakt" variant="ghost" size="md" className="-mx-3">
                  {s.cta} <ArrowIcon />
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
