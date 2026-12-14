import type { ReactNode } from "react";
import { Info, ShieldAlert, TriangleAlert } from "lucide-react";
import { cn } from "../../lib/utils";

type CalloutTone = "info" | "notice" | "warning" | "success";

const tones: Record<
  CalloutTone,
  { wrapper: string; icon: string; Icon: typeof Info }
> = {
  info: {
    wrapper: "border-brand-200 bg-brand-50/70 text-ink-900",
    icon: "text-brand-600",
    Icon: Info,
  },
  notice: {
    wrapper: "border-line-strong bg-mist-50 text-ink-700",
    icon: "text-slate-500",
    Icon: ShieldAlert,
  },
  warning: {
    wrapper: "border-amber-100 bg-amber-50 text-ink-900",
    icon: "text-amber-700",
    Icon: TriangleAlert,
  },
  success: {
    wrapper: "border-mint-100 bg-mint-50 text-ink-900",
    icon: "text-mint-600",
    Icon: Info,
  },
};

interface CalloutProps {
  tone?: CalloutTone;
  children: ReactNode;
  className?: string;
  /** Override the icon (pass null to hide). */
  icon?: ReactNode | null;
}

export function Callout({ tone = "info", children, className, icon }: CalloutProps) {
  const config = tones[tone];
  const Icon = config.Icon;
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl border px-4 py-3.5 text-[0.9rem] leading-relaxed",
        config.wrapper,
        className,
      )}
    >
      {icon === null ? null : (
        <span className={cn("mt-0.5 shrink-0", config.icon)} aria-hidden="true">
          {icon ?? <Icon className="size-[1.1rem]" strokeWidth={2.2} />}
        </span>
      )}
      <div className="min-w-0">{children}</div>
    </div>
  );
}
