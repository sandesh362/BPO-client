import { cn } from "../../lib/utils";
import { siteConfig } from "../../config/site";
import logoHorizontal from "../../assets/images/ga-logo-horizontal.png";
import logoStacked from "../../assets/images/ga-logo-stacked.png";
import logoMark from "../../assets/images/ga-logo-mark.png";

interface LogoProps {
  className?: string;
  /** Use light styling on dark backgrounds. */
  onDark?: boolean;
  /** Hide the wordmark and show only the mark (compact mobile headers). */
  markOnly?: boolean;
}

/**
 * G&A Manpower Solutions brand logo, from the owner-supplied artwork.
 *
 * - Default: horizontal lockup (G mark + "G & A" wordmark + "MANPOWER SOLUTIONS" bar).
 * - onDark: the full stacked lockup on a white rounded chip so it reads on the navy footer.
 * - markOnly: just the G mark for compact placements.
 */
export function Logo({ className, onDark = false, markOnly = false }: LogoProps) {
  const alt = siteConfig.brand.name;

  if (markOnly) {
    return (
      <img
        src={logoMark}
        alt={alt}
        width={232}
        height={201}
        className={cn("h-10 w-auto", className)}
      />
    );
  }

  if (onDark) {
    return (
      <span className={cn("inline-flex rounded-2xl bg-white p-4", className)}>
        <img
          src={logoStacked}
          alt={alt}
          width={342}
          height={314}
          className="h-28 w-auto"
        />
      </span>
    );
  }

  return (
    <img
      src={logoHorizontal}
      alt={alt}
      width={756}
      height={201}
      className={cn("h-11 w-auto sm:h-14", className)}
    />
  );
}
