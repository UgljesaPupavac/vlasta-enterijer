import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { siteCopy } from "@/content/copy";
import { galleryItems } from "@/content/gallery";
import { Reveal } from "@/components/effects/Reveal";

// Bento layout map for 8 items: explicit col/row spans for an editorial mosaic.
// Falls back to natural flow if there are more items.
const bentoSpans = [
  "lg:col-span-7 lg:row-span-2 aspect-[5/4] lg:aspect-[6/5]", // 0 — hero image
  "lg:col-span-5 aspect-[4/5]",                                // 1
  "lg:col-span-5 aspect-[5/4]",                                // 2
  "lg:col-span-7 aspect-[16/9] lg:aspect-[16/9]",              // 3 — wide
  "lg:col-span-4 aspect-[3/4]",                                // 4
  "lg:col-span-4 aspect-[3/4]",                                // 5
  "lg:col-span-4 aspect-[3/4]",                                // 6
  "lg:col-span-12 aspect-[21/9]",                              // 7 — full width band
];

export function Gallery() {
  return (
    <section
      id="galerija"
      className="relative bg-[var(--color-cream-50)] py-24 sm:py-32 lg:py-40"
    >
      <Container>
        {/* Editorial heading */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-[var(--color-bronze-600)]">
                {siteCopy.galleryHeading.eyebrow}
              </p>
              <div className="mt-3 hairline text-[var(--color-bronze-600)]" />
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <h2 className="display-xl text-[var(--color-charcoal-900)]">
                Prostor za{" "}
                <span className="display-italic text-[var(--color-bronze-600)]">buduće</span>{" "}
                radove.
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-2xl text-[length:var(--fs-lead)] leading-relaxed text-[var(--color-charcoal-800)]/75">
                {siteCopy.galleryHeading.subtitle}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12">
          {galleryItems.map((item, i) => {
            const span = bentoSpans[i] ?? "lg:col-span-4 aspect-[3/4]";
            const indexLabel = String(i + 1).padStart(2, "0");

            if (item.type === "image" && item.src) {
              return (
                <Reveal
                  key={i}
                  as="figure"
                  delay={i * 50}
                  className={`group relative overflow-hidden rounded-[4px] bg-[var(--color-stone-300)] ${span}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt ?? item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal-900)]/85 via-[var(--color-charcoal-900)]/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <figcaption className="absolute inset-x-5 bottom-5 text-[var(--color-cream-50)]">
                    <div className="flex items-center gap-3">
                      <span className="num-marker text-2xl text-[var(--color-gold-400)]">
                        {indexLabel}
                      </span>
                      <span className="eyebrow text-[var(--color-cream-100)]/80">
                        {item.label}
                      </span>
                    </div>
                    <p className="mt-2 max-w-md font-[family-name:var(--font-display)] text-xl leading-tight transition-transform duration-500 group-hover:-translate-y-0.5 sm:text-2xl">
                      {item.title}
                    </p>
                  </figcaption>
                </Reveal>
              );
            }
            return (
              <Reveal
                key={i}
                as="figure"
                delay={i * 50}
                className={`relative flex flex-col justify-between overflow-hidden rounded-[4px] border border-dashed border-[var(--color-walnut-700)]/30 bg-[var(--color-cream-100)] p-5 ${span}`}
              >
                <div aria-hidden className="absolute inset-0 texture-grain opacity-60" />
                <div className="relative flex items-center gap-3">
                  <span className="num-marker text-xl text-[var(--color-bronze-600)]">
                    {indexLabel}
                  </span>
                  <span className="eyebrow text-[var(--color-walnut-700)]/80">{item.label}</span>
                </div>
                <div className="relative">
                  <p className="font-[family-name:var(--font-display)] text-xl text-[var(--color-charcoal-900)] sm:text-2xl">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-charcoal-800)]/55">
                    Buduća fotografija realnog projekta
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
