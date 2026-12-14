import { useId } from "react";
import { cn } from "../../lib/utils";
import { siteConfig } from "../../config/site";

interface LogoProps {
  className?: string;
  /** Use light styling on dark backgrounds. */
  onDark?: boolean;
  /** Hide the wordmark and show only the mark (compact mobile headers). */
  markOnly?: boolean;
}

/**
 * Brand mark: three ascending bars inside a rounded tile — a subtle
 * "career progression" motif — plus a temporary text wordmark.
 * Replace the wordmark once the final logo asset is supplied.
 */
export function Logo({ className, onDark = false, markOnly = false }: LogoProps) {
  const gradientId = useId();
  const [primaryWord, ...restWords] = siteConfig.brand.name.split(" ");
  const secondaryWord = restWords.join(" ");

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative grid size-9 shrink-0 place-items-center rounded-[0.7rem] shadow-[0_6px_14px_-6px_rgb(49_92_245/0.55)]",
          onDark ? "bg-white" : "bg-navy-900",
        )}
      >
        <svg
          viewBox="0 0 24 24"
          className="size-[1.35rem]"
          role="img"
          aria-label={`${siteConfig.brand.name} mark`}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#315CF5" />
              <stop offset="100%" stopColor="#6E90FB" />
            </linearGradient>
          </defs>
          <rect x="4" y="14" width="4.2" height="6" rx="1.4" fill={onDark ? "#315CF5" : "#6E90FB"} />
          <rect x="9.9" y="10" width="4.2" height="10" rx="1.4" fill={onDark ? "#2449DB" : "#9DB7FF"} />
          <rect x="15.8" y="5.5" width="4.2" height="14.5" rx="1.4" fill={onDark ? "#315CF5" : `url(#${gradientId})`} />
          <path
            d="M4.6 9.6 9.4 6.9 12.6 7.4 18.2 2.9"
            fill="none"
            stroke={onDark ? "#0b7f60" : "#0f9d76"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.4 2.9h2.8v2.8"
            fill="none"
            stroke={onDark ? "#0b7f60" : "#0f9d76"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {markOnly ? null : (
        <span
          className={cn(
            "text-[1.06rem] leading-none font-extrabold tracking-[-0.02em]",
            onDark ? "text-white" : "text-ink-900",
          )}
        >
          {primaryWord}
          {secondaryWord ? (
            <span className={onDark ? "text-brand-300" : "text-brand-600"}> {secondaryWord}</span>
          ) : null}
        </span>
      )}
    </span>
  );
}
