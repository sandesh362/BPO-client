import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline-light" | "whatsapp" | "dark";
type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap rounded-full transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:cursor-not-allowed disabled:opacity-55 active:translate-y-px";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-500 text-white shadow-[0_10px_24px_-10px_rgb(49_92_245/0.65)] hover:bg-brand-600 hover:shadow-[0_14px_30px_-10px_rgb(49_92_245/0.7)]",
  secondary:
    "bg-white text-ink-900 border border-line-strong hover:border-ink-900/30 hover:bg-mist-50",
  ghost: "text-ink-700 hover:bg-navy-900/5 hover:text-ink-900",
  "outline-light":
    "border border-white/25 bg-white/5 text-white hover:bg-white/12 hover:border-white/45",
  whatsapp:
    "bg-[#128C4A] text-white shadow-[0_10px_24px_-12px_rgb(18_140_74/0.7)] hover:bg-[#0f7a40]",
  dark: "bg-navy-900 text-white hover:bg-navy-800",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[0.84rem]",
  md: "h-11 px-5 text-[0.92rem]",
  lg: "h-12 px-6 text-[0.97rem] sm:h-[3.25rem] sm:px-7",
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

interface ButtonAsButton
  extends CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  to?: undefined;
  href?: undefined;
}

interface ButtonAsLink extends CommonProps {
  to: string;
  href?: undefined;
  external?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
}

interface ButtonAsAnchor extends CommonProps {
  href: string;
  external?: boolean;
  to?: undefined;
  disabled?: boolean;
  "aria-label"?: string;
}

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

function isExternalHref(href: string): boolean {
  return /^(https?:|mailto:|tel:)/i.test(href);
}

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(props, ref) {
    const { variant = "primary", size = "md", className, children } = props;
    const classes = cn(base, variants[variant], sizes[size], className);

    if ("to" in props && props.to !== undefined) {
      const { to, onClick, disabled, "aria-label": ariaLabel } = props;
      if (disabled) {
        return (
          <span className={cn(classes, "pointer-events-none opacity-55")} aria-disabled="true">
            {children}
          </span>
        );
      }
      return (
        <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel}>
          {children}
        </Link>
      );
    }

    if ("href" in props && props.href !== undefined) {
      const { href, external, disabled, "aria-label": ariaLabel } = props;
      if (disabled) {
        return (
          <span className={cn(classes, "pointer-events-none opacity-55")} aria-disabled="true">
            {children}
          </span>
        );
      }
      const externalProps =
        external || isExternalHref(href)
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {};
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          aria-label={ariaLabel}
          {...externalProps}
        >
          {children}
        </a>
      );
    }

    const { type = "button", ...rest } = props as ButtonAsButton;
    void rest.variant;
    void rest.size;
    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} type={type} className={classes} {...rest}>
        {children}
      </button>
    );
  },
);
