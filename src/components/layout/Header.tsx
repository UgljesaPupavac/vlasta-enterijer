"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { MenuIcon, CloseIcon, PhoneIcon } from "@/components/ui/Icons";
import { siteCopy } from "@/content/copy";
import { contact } from "@/lib/contact";

const SECTION_IDS = ["usluge", "dekorativne-tehnike", "galerija", "kontakt"];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY;
      setScrolled(sy > 16);
      const max = (document.documentElement.scrollHeight - window.innerHeight) || 1;
      setProgress(Math.min(1, Math.max(0, sy / max)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        // pick the entry most in view
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // While at top, the header floats over the dark hero — use light styling.
  const onDark = !scrolled;
  const linkColor = onDark
    ? "text-[var(--color-cream-100)]/85 hover:text-[var(--color-cream-50)]"
    : "text-[var(--color-charcoal-800)]/85 hover:text-[var(--color-walnut-700)]";
  const burgerCls = onDark
    ? "border-[var(--color-cream-100)]/40 text-[var(--color-cream-50)]"
    : "border-[var(--color-stone-300)] text-[var(--color-walnut-700)]";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[var(--color-cream-50)]/90 backdrop-blur-md border-b border-[var(--color-stone-300)]/50"
          : "bg-transparent"
      }`}
    >
      <Container
        className={`flex items-center justify-between transition-all duration-500 ${
          scrolled ? "h-14 sm:h-16" : "h-20 sm:h-24"
        }`}
      >
        <Logo inverted={onDark} />
        <nav aria-label="Glavna navigacija" className="hidden lg:block">
          <ul className="flex items-center gap-9 text-sm">
            {siteCopy.nav.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = active === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`relative inline-flex flex-col items-center gap-1.5 py-2 transition-colors ${linkColor}`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden
                      className={`h-px w-6 origin-center transition-all duration-500 ${
                        isActive
                          ? "scale-x-100 bg-[var(--color-gold-500)]"
                          : "scale-x-0 bg-[var(--color-gold-500)]/0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="hidden lg:block">
          <ButtonLink
            href={contact.phone.href}
            variant={onDark ? "secondary" : "primary"}
            size="md"
          >
            <PhoneIcon />
            {siteCopy.hero.primaryCta}
          </ButtonLink>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border ${burgerCls}`}
          aria-label="Otvori meni"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <MenuIcon />
        </button>
      </Container>

      {/* Scroll progress hairline */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-transparent"
      >
        <div
          className="h-full origin-left bg-[var(--color-gold-500)] transition-[transform] duration-150"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobilni meni"
          className="fixed inset-0 z-50 bg-[var(--color-cream-50)] lg:hidden"
        >
          <div className="flex h-16 items-center justify-between px-5 sm:h-20 sm:px-8">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-stone-300)] text-[var(--color-walnut-700)]"
              aria-label="Zatvori meni"
            >
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="Mobilna navigacija" className="px-5 sm:px-8">
            <ul className="flex flex-col gap-1 border-t border-[var(--color-stone-300)]/60 pt-6">
              {siteCopy.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-4 text-2xl font-[family-name:var(--font-display)] text-[var(--color-charcoal-900)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <ButtonLink href={contact.phone.href} variant="primary" size="lg" className="w-full">
                <PhoneIcon /> {siteCopy.hero.primaryCta}
              </ButtonLink>
              <ButtonLink href="#kontakt" variant="outline" size="lg" className="w-full" onClick={() => setOpen(false)}>
                {siteCopy.hero.secondaryCta}
              </ButtonLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
