import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

/* ------------------------------------------------------------------ */
/*  Section primitives                                                 */
/* ------------------------------------------------------------------ */

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  titleId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
  className,
  titleId,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  return (
    <div
      className={cn(
        "max-w-2xl",
        isCentered && "mx-auto text-center",
        align === "left" && "max-w-xl",
        className,
      )}
    >
      {eyebrow ? (
        <p className={cn("eyebrow", tone === "dark" ? "text-brand-300" : "text-brand-600")}>
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={titleId}
        className={cn(
          "mt-3 text-[length:var(--text-h2)] leading-[1.12] tracking-[-0.028em] font-extrabold",
          tone === "dark" ? "text-white" : "text-ink-900",
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "mt-4 text-[1.02rem] leading-relaxed",
            tone === "dark" ? "text-white/70" : "text-slate-500",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

interface PageHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
}

/** Compact editorial header for inner pages. */
export function PageHeader({ eyebrow, title, lead, children, align = "left" }: PageHeaderProps) {
  return (
    <header className={cn("relative overflow-hidden border-b border-line bg-mist-50")}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-soft [mask-image:linear-gradient(to_bottom,black,transparent_85%)] opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8rem] h-[26rem] w-[26rem] rounded-full bg-brand-500/12 blur-3xl"
      />
      <div className={cn("container-page relative py-14 sm:py-18 lg:py-20", align === "center" && "text-center")}>
        <div className={cn(align === "center" && "mx-auto max-w-3xl")}>
          {eyebrow ? <p className="eyebrow text-brand-600">{eyebrow}</p> : null}
          <h1 className="mt-3 max-w-3xl text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] leading-[1.07] font-extrabold tracking-[-0.03em] text-ink-900">
            {title}
          </h1>
          {lead ? (
            <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-slate-500">{lead}</p>
          ) : null}
          {children ? <div className="mt-7">{children}</div> : null}
        </div>
      </div>
    </header>
  );
}
