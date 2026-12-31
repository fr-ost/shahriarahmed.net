import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface Fact {
  label: string;
  value: ReactNode;
}

/** Labels and values as a list with lines: in one column, or in `cols` from tablets up. */
export function Facts({
  items,
  cols = 1,
  className,
}: {
  items: Fact[];
  cols?: 1 | 2;
  className?: string;
}) {
  return (
    <dl className={cn("grid", cols === 2 && "gap-x-10 sm:grid-cols-2", className)}>
      {items.map((item) => (
        <div
          key={item.label}
          className={cn(
            "border-t border-line py-4",
            cols === 1 && "grid gap-x-8 gap-y-0.5 sm:grid-cols-[11rem_1fr]",
          )}
        >
          <dt className="text-faint">{item.label}</dt>
          <dd className={cn(cols === 2 && "text-xl font-semibold leading-snug")}>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
