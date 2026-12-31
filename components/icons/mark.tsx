import { markLetter } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * Personal mark: an S in a marigold well. The favicon and app icons are made
 * from the same shapes (scripts/generate-icons.mjs).
 */
export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
    >
      <circle cx="16" cy="16" r="16" fill="var(--sun)" />
      <path d={markLetter} fill="var(--ink)" />
    </svg>
  );
}
