import type { ReactNode, MouseEvent } from "react";
import { Link } from "react-router-dom";

interface SmartLinkProps {
  to: string;
  className?: string;
  children: ReactNode;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  "aria-label"?: string;
  "aria-current"?: "page" | "step" | "location" | "date" | "time" | "true" | "false" | undefined;
  title?: string;
}

/**
 * Handles internal SPA paths, hash-only anchors and external URLs consistently.
 * Keeps a single link abstraction so future analytics or routing changes stay
 * in one place.
 */
export function SmartLink({ to, children, onClick, ...rest }: SmartLinkProps) {
  if (/^(https?:|mailto:|tel:)/i.test(to)) {
    const external = /^https?:/i.test(to);
    return (
      <a
        href={to}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  if (to.startsWith("#") || to.startsWith("/#")) {
    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event);
      if (to.startsWith("#")) {
        const target = document.querySelector(to);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.replaceState(null, "", to);
        }
      }
    };
    return (
      <a href={to} onClick={handleClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link to={to} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}
