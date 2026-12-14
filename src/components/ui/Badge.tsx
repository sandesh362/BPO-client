import type { HTMLAttributes } from "react";
import { cn } from "../../lib/utils";

type BadgeTone = "brand" | "mint" | "neutral" | "amber" | "dark" | "light";

const tones: Record<BadgeTone, string> = {
  brand: "bg-brand-50 text-brand-700 ring-brand-200",
  mint: "bg-mint-50 text-mint-700 ring-mint-100",
  neutral: "bg-mist-100 text-slate-500 ring-line-strong",
  amber: "bg-amber-50 text-amber-700 ring-amber-100",
  dark: "bg-navy-900 text-white ring-navy-800",
  light: "bg-white/10 text-white ring-white/20",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

export function Badge({ tone = "neutral", className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.72rem] font-bold tracking-wide ring-1 ring-inset",
        tones[tone],
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
