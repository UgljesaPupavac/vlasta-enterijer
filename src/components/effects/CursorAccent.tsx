"use client";

import { useEffect, useRef } from "react";

/**
 * A soft cursor accent dot that follows the pointer inside its parent section.
 * - Pointer devices only (skipped on touch).
 * - Honors prefers-reduced-motion.
 * - Uses mix-blend-mode for visibility on dark sections.
 */
export function CursorAccent({ blend = "difference" as "difference" | "screen" | "overlay" }) {
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const dot = dotRef.current;
    if (!dot) return;
    const parent = dot.parentElement;
    if (!parent) return;

    let raf = 0;
    let tx = 0, ty = 0, x = 0, y = 0;
    let visible = false;

    const onMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      tx = e.clientX - rect.left;
      ty = e.clientY - rect.top;
      if (!visible) {
        visible = true;
        x = tx; y = ty;
        dot.style.opacity = "1";
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      visible = false;
      dot.style.opacity = "0";
    };
    const onOverInteractive = (e: Event) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const interactive = t.closest("a,button,input,select,textarea,label");
      dot.dataset.hover = interactive ? "true" : "false";
    };

    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      if (Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    parent.addEventListener("pointermove", onMove);
    parent.addEventListener("pointerleave", onLeave);
    parent.addEventListener("pointerover", onOverInteractive);
    return () => {
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
      parent.removeEventListener("pointerover", onOverInteractive);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden
      className="cursor-accent pointer-events-none absolute left-0 top-0 z-20 h-8 w-8 rounded-full opacity-0"
      style={{
        background: "var(--color-gold-400)",
        mixBlendMode: blend,
        transition: "opacity .3s ease, width .25s ease, height .25s ease",
      }}
    />
  );
}
