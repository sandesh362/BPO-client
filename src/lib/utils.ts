import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge conditional class names with Tailwind conflict resolution. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Build an internal path with query params (URL-encoded). */
export function buildPath(
  pathname: string,
  params: Record<string, string | undefined | null>,
  hash?: string,
): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, value);
    }
  }
  const query = search.toString();
  return `${pathname}${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}`;
}

/** Human-friendly reference for a submitted inquiry (no personal data). */
export function createReferenceId(now: Date = new Date()): string {
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `BPO-${y}${m}${d}-${random}`;
}

/** Current year for the copyright notice. */
export function currentYear(now: Date = new Date()): number {
  return now.getFullYear();
}

/** True when the code is running in the browser. */
export const isBrowser = typeof window !== "undefined";
