import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";
import { siteCopy, decorativeImages } from "@/content/copy";
import { Reveal } from "@/components/effects/Reveal";

export function DecorativeTechniques() {
  const heading = siteCopy.decorativeHeading;
  const items = siteCopy.decorativeTechniques;
  return (
    <section
      id="dekorativne-tehnike"
      className="relative isolate overflow-hidden bg-[var(--color-charcoal-900)] py-24 text-[var(--color-cream-100)] sm:py-32 lg:py-40"
    >
      <div aria-hidden className="absolute inset-0 -z-10 texture-plaster opacity-30" />
      <div aria-hidden className="absolute inset-0 -z-10 texture-grain opacity-20" />

      <Container className="relative">
        {/* Editorial heading block */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-[var(--color-gold-400)]">{heading.eyebrow}</p>
              <div className="mt-3 hairline text-[var(--color-gold-400)]" />
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <h2 className="display-xl text-[var(--color-cream-50)]">
                Zidovi koji postaju{" "}
                <span className="display-italic text-[var(--color-gold-400)]">centralni</span>{" "}
                detalj enterijera.
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-2xl text-[length:var(--fs-lead)] leading-relaxed text-[var(--color-cream-100)]/80">
                {heading.subtitle}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Image-led editorial cards (asymmetric pairs) */}
        <div className="mt-20 grid gap-x-8 gap-y-20 lg:grid-cols-12 lg:gap-y-28">
          {items.map((t, i) => {
            const img = decorativeImages[t.name];
            const isOdd = i % 2 === 1;
            // Alternate column layout for editorial asymmetry
            const colClass = isOdd
              ? "lg:col-span-7 lg:col-start-6"
              : "lg:col-span-6 lg:col-start-1";
            const pairOffset = isOdd ? "lg:mt-24" : "";
            return (
              <Reveal
                key={t.name}
                as="article"
                delay={i * 60}
                className={`group relative ${colClass} ${pairOffset}`}
              >
                <div className="flex items-baseline gap-5">
                  <span className="num-marker text-[clamp(3rem,1.5rem+5vw,6rem)] leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="hairline flex-1 text-[var(--color-cream-100)]" />
                </div>

                <div className="relative mt-6 overflow-hidden rounded-[4px]">
                  <div className="relative aspect-[4/5] sm:aspect-[5/4]">
                    {img && (
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.06]"
                      />
                    )}
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal-900)]/85 via-[var(--color-charcoal-900)]/15 to-transparent"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-[var(--color-cream-50)]/90 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[var(--color-walnut-700)]">
                      Ilustracija
                    </span>
                  </div>
                </div>

                <div className="mt-7 max-w-xl">
                  <h3 className="font-[family-name:var(--font-display)] text-[length:var(--fs-h3)] text-[var(--color-cream-50)]">
                    {t.name}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[var(--color-cream-100)]/80">
                    {t.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-24 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm text-[var(--color-cream-100)]/65">
            Konačan izbor tehnike pravimo zajedno — prema svetlu, prostoru i tonu koji želite.
          </p>
          <ButtonLink href="#kontakt" variant="secondary" size="lg">
            Dogovorite konsultaciju <ArrowIcon />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
