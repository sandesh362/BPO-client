import { cn } from "../../lib/utils";

interface PlaceholderChipProps {
  children?: string;
  className?: string;
}

/**
 * Clearly marked "to be confirmed" chip for owner-supplied business details
 * that have not been provided yet (contact details, legal entity, etc.).
 * Never styled to look like real contact information.
 */
export function PlaceholderChip({
  children = "To be confirmed",
  className,
}: PlaceholderChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-dashed border-slate-400/70 bg-mist-50 px-2 py-0.5 text-[0.78rem] font-semibold text-slate-500",
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-amber-500/80" />
      {children}
    </span>
  );
}
