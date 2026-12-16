import { MessageCircle } from "lucide-react";
import { cn } from "../../lib/utils";
import { buildWhatsAppLink, type WhatsAppLink } from "../../lib/whatsapp";
import { Button } from "./Button";

interface WhatsAppActionProps {
  /** Prefilled message — falls back to the general template. */
  message?: string;
  /** Prebuilt link (e.g. from buildWhatsAppCategoryLink). Takes precedence over message. */
  link?: WhatsAppLink | null;
  label?: string;
  variant?: "whatsapp" | "outline-light" | "secondary" | "primary";
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Render a non-interactive note when the number is not configured yet. */
  showUnconfiguredNote?: boolean;
  unconfiguredClassName?: string;
}

/**
 * WhatsApp click-to-chat action.
 * When VITE_WHATSAPP_NUMBER is not configured, no broken link is rendered —
 * either nothing (showUnconfiguredNote=false) or an honest note.
 */
export function WhatsAppAction({
  message,
  link,
  label = "Chat on WhatsApp",
  variant = "whatsapp",
  size = "md",
  className,
  showUnconfiguredNote = true,
  unconfiguredClassName,
}: WhatsAppActionProps) {
  const resolved = link ?? buildWhatsAppLink(message);

  if (!resolved) {
    if (!showUnconfiguredNote) return null;
    return (
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-dashed border-slate-400/70 bg-mist-50 px-4 py-2 text-[0.82rem] font-semibold text-slate-500",
          unconfiguredClassName,
          className,
        )}
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        WhatsApp link available once the business number is configured
      </span>
    );
  }

  return (
    <Button href={resolved.href} external variant={variant} size={size} className={className}>
      <MessageCircle className="size-[1.1rem]" strokeWidth={2.2} aria-hidden="true" />
      {label}
    </Button>
  );
}
