import { useEffect, useState } from "react";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Reveals an element once it enters the viewport.
 *
 * Fail-safe by design: content must never stay hidden. The element becomes
 * visible when ANY of these happen first:
 *  - it is already in/above the viewport on mount (covers deep links, anchors
 *    and full-page rendering)
 *  - an IntersectionObserver reports it intersecting
 *  - a throttled scroll/resize check finds it in view (fallback for browsers
 *    or fast scrolls where the observer callback is skipped)
 *  - a safety timeout elapses (observer unavailable, print, unusual embeds)
 *
 * prefers-reduced-motion users get the visible state immediately.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const [ref, setRef] = useState<T | null>(null);
  const [visible, setVisible] = useState<boolean>(
    () => prefersReducedMotion() || typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    if (!ref || visible) return;

    let revealed = false;
    let scheduledCheck = 0;

    const isInView = () => {
      const rect = ref.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      return rect.top <= viewportHeight * 0.96 && rect.bottom >= 0;
    };

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setVisible(true);
      cleanup();
    };

    const onScrollOrResize = () => {
      if (!revealed && isInView()) reveal();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal();
            break;
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );

    // Safety net: if nothing has fired after a few seconds, show the content.
    const safetyTimer = window.setTimeout(reveal, 4000);

    const scheduleCheck = () => {
      if (scheduledCheck) return;
      scheduledCheck = window.setTimeout(() => {
        scheduledCheck = 0;
        onScrollOrResize();
      }, 120);
    };

    const cleanup = () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
      window.clearTimeout(scheduledCheck);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
    };

    observer.observe(ref);
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });
    // Initial check after layout settles (covers elements already on screen).
    const raf = window.requestAnimationFrame(() => {
      if (isInView()) reveal();
    });

    return () => {
      window.cancelAnimationFrame(raf);
      cleanup();
    };
  }, [ref, visible]);

  return { ref: setRef, visible };
}
