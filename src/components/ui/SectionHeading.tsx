type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  inverted?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  inverted = false,
}: Props) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-3xl ${alignCls}`}>
      {eyebrow && (
        <p
          className={`mb-4 text-xs uppercase tracking-[0.22em] ${
            inverted ? "text-[var(--color-gold-400)]" : "text-[var(--color-bronze-600)]"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl ${
          inverted ? "text-[var(--color-cream-50)]" : "text-[var(--color-charcoal-900)]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-base sm:text-lg leading-relaxed ${
            inverted
              ? "text-[var(--color-cream-100)]/80"
              : "text-[var(--color-charcoal-800)]/75"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
