import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 select-none whitespace-nowrap";

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--color-walnut-700)] text-[var(--color-cream-50)] hover:bg-[var(--color-charcoal-800)] shadow-[0_8px_24px_-12px_rgba(74,53,34,0.5)]",
  secondary:
    "bg-[var(--color-gold-500)] text-[var(--color-charcoal-900)] hover:bg-[var(--color-gold-400)]",
  ghost:
    "text-[var(--color-walnut-700)] hover:bg-[var(--color-sand-200)]/60",
  outline:
    "border border-[var(--color-walnut-700)]/30 text-[var(--color-walnut-700)] hover:border-[var(--color-walnut-700)] hover:bg-[var(--color-cream-100)]",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

type AnchorProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"a">, "className" | "children"> & {
    href: string;
    external?: boolean;
  };

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  external,
  href,
  children,
  ...rest
}: AnchorProps) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const isHash = href.startsWith("#");
  const isTel = href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("viber:");
  if (external || isTel) {
    return (
      <a
        href={href}
        className={cls}
        rel={external ? "noopener noreferrer" : undefined}
        target={external ? "_blank" : undefined}
        {...rest}
      >
        {children}
      </a>
    );
  }
  if (isHash) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

type ButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`${base} ${sizes[size]} ${variants[variant]} disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
