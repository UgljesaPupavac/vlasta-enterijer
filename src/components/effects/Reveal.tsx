"use client";

import type { ElementType, ReactNode } from "react";
import { useReveal } from "@/lib/useReveal";

type Props = {
  children: ReactNode;
  as?: ElementType;
  delay?: number; // ms
  className?: string;
};

export function Reveal({ children, as: Tag = "div", delay = 0, className = "" }: Props) {
  const { ref, revealed } = useReveal<HTMLElement>();
  return (
    <Tag
      ref={ref as never}
      data-revealed={revealed ? "true" : "false"}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${className}`}
    >
      {children}
    </Tag>
  );
}
