import type { ReactNode } from "react";
import { cn } from "../../lib/utils";
import { useReveal } from "../../hooks/useReveal";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Delay in milliseconds for staggered reveals. */
  delay?: number;
  as?: "div" | "li" | "section" | "article";
}

/**
 * Subtle scroll-into-view reveal. Content is always rendered (visible without
 * JavaScript); only opacity/translation animate, and reduced-motion users see
 * everything immediately.
 */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Tag = as as "div";
  return (
    <Tag
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100",
        className,
      )}
      style={visible && delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
