import { formatUpdated, pageUpdatedAt } from "@/lib/lastmod";
import { cn } from "@/lib/utils";

/** "Last updated 21 December 2026", from the page's `updatedAt`. */
export function LastUpdated({ href, className }: { href: string; className?: string }) {
  const date = pageUpdatedAt(href);
  if (!date) return null;
  return (
    <p className={cn("text-sm text-faint", className)}>
      Last updated <time dateTime={date}>{formatUpdated(date)}</time>
    </p>
  );
}
