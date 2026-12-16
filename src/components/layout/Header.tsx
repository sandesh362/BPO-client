import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "../../lib/utils";
import { Logo } from "../ui/Logo";
import { SmartLink } from "../ui/SmartLink";
import { primaryCta, primaryNav } from "../../config/navigation";
import { routes } from "../../config/routes";
import { siteConfig } from "../../config/site";

function isActivePath(itemTo: string, pathname: string): boolean {
  if (itemTo.includes("#")) return false;
  if (itemTo === routes.home) return pathname === routes.home;
  return pathname === itemTo || pathname.startsWith(`${itemTo}/`);
}

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the mobile menu whenever the route changes.
  // React's "adjust state during render" pattern avoids an extra effect pass.
  const locationKey = `${location.pathname}${location.search}${location.hash}`;
  const [prevLocationKey, setPrevLocationKey] = useState(locationKey);
  if (prevLocationKey !== locationKey) {
    setPrevLocationKey(locationKey);
    if (open) setOpen(false);
  }

  // Elevate the header once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: lock body scroll, move focus in, support Escape and a simple tab loop.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    const focusFirst = () => {
      const first = panel?.querySelector<HTMLElement>(focusableSelector);
      (first ?? menuButtonRef.current)?.focus();
    };
    const raf = window.requestAnimationFrame(focusFirst);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(focusableSelector)).filter(
        (el) => el.offsetParent !== null,
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      const active = document.activeElement;
      if (event.shiftKey) {
        if (active === first || active === menuButtonRef.current) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300",
        scrolled || open
          ? "border-b border-line/80 bg-white/92 shadow-header backdrop-blur-md"
          : "border-b border-transparent bg-white/70 backdrop-blur-sm",
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <Link
          to={routes.home}
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500"
          aria-label={`${siteConfig.brand.name} — home`}
        >
          <Logo />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 rounded-full border border-line/80 bg-white/70 p-1 shadow-[0_2px_10px_-6px_rgb(16_27_51/0.15)]">
            {primaryNav.map((item) => {
              const active = isActivePath(item.to, location.pathname);
              const linkClass = cn(
                "inline-flex items-center rounded-full px-3.5 py-2 text-[0.86rem] font-semibold transition-colors",
                active
                  ? "bg-navy-900 text-white"
                  : "text-slate-500 hover:bg-navy-900/5 hover:text-ink-900",
              );
              if (item.to.includes("#")) {
                return (
                  <li key={item.label}>
                    <SmartLink to={item.to} className={linkClass}>
                      {item.label}
                    </SmartLink>
                  </li>
                );
              }
              return (
                <li key={item.label}>
                  <NavLink to={item.to} className={linkClass} aria-current={active ? "page" : undefined}>
                    {item.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to={primaryCta.to}
            className="hidden items-center gap-1.5 rounded-full bg-brand-500 px-4.5 py-2.5 text-[0.86rem] font-bold text-white shadow-[0_10px_22px_-10px_rgb(49_92_245/0.7)] transition-all hover:bg-brand-600 sm:inline-flex"
          >
            {primaryCta.label}
            <ArrowUpRight className="size-4" strokeWidth={2.4} aria-hidden="true" />
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line-strong bg-white text-ink-900 transition-colors hover:bg-mist-50 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      <div id="mobile-menu" ref={panelRef} className={cn("lg:hidden", open ? "block" : "hidden")}>
        <nav
          aria-label="Mobile"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-white shadow-float"
        >
          <ul className="container-page flex flex-col gap-1 py-4">
            {primaryNav.map((item) => {
              const active = isActivePath(item.to, location.pathname);
              const linkClass = cn(
                "flex items-center justify-between rounded-xl px-4 py-3 text-[0.98rem] font-semibold transition-colors",
                active ? "bg-brand-50 text-brand-700" : "text-ink-900 hover:bg-mist-50",
              );
              return (
                <li key={item.label}>
                  {item.to.includes("#") ? (
                    <SmartLink to={item.to} className={linkClass} onClick={() => setOpen(false)}>
                      {item.label}
                    </SmartLink>
                  ) : (
                    <NavLink
                      to={item.to}
                      className={linkClass}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              );
            })}
            <li className="mt-3 border-t border-line pt-4">
              <Link
                to={primaryCta.to}
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-brand-500 px-5 py-3 text-[0.95rem] font-bold text-white shadow-[0_10px_22px_-10px_rgb(49_92_245/0.7)]"
              >
                {primaryCta.label}
                <ArrowUpRight className="size-4" strokeWidth={2.4} aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
