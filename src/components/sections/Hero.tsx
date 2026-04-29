"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { PhoneIcon, ArrowIcon } from "@/components/ui/Icons";
import { siteCopy, heroImage } from "@/content/copy";
import { contact } from "@/lib/contact";
import { CursorAccent } from "@/components/effects/CursorAccent";

export function Hero() {
  const c = siteCopy.hero;
  const imgWrapRef = useRef<HTMLDivElement | null>(null);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const onChange = () => setReduce(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const el = imgWrapRef.current;
        if (el) {
          const y = window.scrollY * 0.18;
          el.style.transform = `translate3d(0, ${y}px, 0)`;
        }
        raf = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-[var(--color-charcoal-900)] text-[var(--color-cream-50)]"
      style={{ minHeight: "min(100svh, 980px)" }}
    >
      {/* Full-bleed image with parallax + Ken Burns */}
      <div
        ref={imgWrapRef}
        aria-hidden
        className="absolute inset-0 -z-10 will-change-transform"
      >
        <div className="relative h-[120%] w-full">
          <Image
            src={heroImage.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="ken-burns object-cover"
          />
        </div>
      </div>

      {/* Layered overlays */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(26,23,20,0.55) 0%, rgba(26,23,20,0.35) 35%, rgba(26,23,20,0.55) 70%, rgba(26,23,20,0.92) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 80% at 80% 20%, rgba(184,146,74,0.18), transparent 60%), radial-gradient(80% 60% at 10% 90%, rgba(74,53,34,0.45), transparent 60%)",
        }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 texture-grain opacity-30 mix-blend-overlay" />

      {/* Cursor accent (mounts inside this section only) */}
      <CursorAccent blend="difference" />

      {/* Top eyebrow row */}
      <Container className="relative z-10 flex items-center justify-between pt-28 sm:pt-32 lg:pt-36">
        <span className="eyebrow inline-flex items-center gap-3 text-[var(--color-cream-100)]/80">
          <span className="h-px w-8 bg-[var(--color-gold-400)]" />
          {c.eyebrow}
        </span>
        <span className="eyebrow hidden text-[var(--color-cream-100)]/70 sm:inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-gold-400)]" />
          {c.areaBadge}
        </span>
      </Container>

      {/* Main headline */}
      <Container className="relative z-10 grid items-end gap-12 pb-40 pt-16 sm:pb-48 sm:pt-20 lg:grid-cols-12 lg:pb-56 lg:pt-24">
        <div className="lg:col-span-12">
          <h1 className="display-xl text-[var(--color-cream-50)]">
            <span className="block">Topao</span>
            <span className="block">
              <span className="display-italic text-[var(--color-gold-400)]">premium</span>{" "}
              enterijer
            </span>
            <span className="block text-[var(--color-cream-100)]/85">počinje zidovima.</span>
          </h1>
        </div>

        <div className="lg:col-span-7">
          <p className="max-w-xl text-[length:var(--fs-lead)] leading-relaxed text-[var(--color-cream-100)]/85">
            {c.subtitle}
          </p>
        </div>

        <div className="lg:col-span-5 lg:flex lg:justify-end">
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href={contact.phone.href} variant="secondary" size="lg">
              <PhoneIcon /> {c.primaryCta}
            </ButtonLink>
            <ButtonLink
              href="#kontakt"
              variant="outline"
              size="lg"
              className="!border-[var(--color-cream-100)]/40 !text-[var(--color-cream-50)] hover:!bg-[var(--color-cream-50)]/10 hover:!border-[var(--color-cream-50)]"
            >
              {c.secondaryCta} <ArrowIcon />
            </ButtonLink>
          </div>
        </div>
      </Container>

      {/* Bottom data strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-[var(--color-cream-100)]/15 bg-[var(--color-charcoal-900)]/60 backdrop-blur-sm">
        <Container className="grid grid-cols-2 gap-6 py-5 text-[var(--color-cream-100)]/80 sm:grid-cols-4 sm:py-6">
          <DataCell k="Atelijer" v="Ambiento" />
          <DataCell k="Domen" v="Cela Srbija" />
          <DataCell k="Disciplina" v="Moler · Dekor · Detalji" />
          <DataCell k="Pristup" v="Pažljiv · Direktan" />
        </Container>
      </div>

      {/* Scroll cue */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-28 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-[var(--color-cream-100)]/60 lg:flex"
      >
        <span className="eyebrow">Scroll</span>
        <span className="block h-8 w-px bg-[var(--color-cream-100)]/40" />
      </div>
    </section>
  );
}

function DataCell({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="eyebrow text-[var(--color-gold-400)]">{k}</span>
      <span className="font-[family-name:var(--font-display)] text-base text-[var(--color-cream-50)] sm:text-lg">
        {v}
      </span>
    </div>
  );
}
