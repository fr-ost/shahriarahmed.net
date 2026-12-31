import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Fact } from "./facts";

/** Labels and values one above the other, for a narrow column beside a text. */
export function AtAGlance({ items, className }: { items: Fact[]; className?: string }) {
  return (
    <dl className={cn("rows", className)}>
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-wrap items-baseline justify-between gap-x-6 py-3"
        >
          <dt className="small text-faint">{item.label}</dt>
          <dd className="text-right font-semibold">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A text with a column of facts beside it, which stays in view on large screens. */
export function WithAside({
  children,
  aside,
  label,
}: {
  children: ReactNode;
  aside: ReactNode;
  /** Accessible name of the column. */
  label: string;
}) {
  return (
    <div className="wrap grid gap-x-16 gap-y-16 lg:grid-cols-12">
      <div className="min-w-0 space-y-16 lg:col-span-8">{children}</div>
      <aside aria-label={label} className="lg:col-span-4">
        <div className="space-y-10 lg:sticky lg:top-28">{aside}</div>
      </aside>
    </div>
  );
}

/** A titled part of a long text. */
export function Part({
  id,
  title,
  lang,
  children,
}: {
  /** The id of the heading. */
  id: string;
  title: string;
  lang?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} lang={lang}>
      <h2 id={id} className="heading">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}
