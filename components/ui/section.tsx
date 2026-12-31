import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  /** Anchor in the URL; the heading's id is `<id>-title`. */
  id: string;
  title: ReactNode;
  /** A paragraph under the heading. */
  intro?: ReactNode;
  /** Ground: lilac, violet ink or marigold. Plain when left out. */
  tone?: "soft" | "ink" | "sun";
  /** The heading in a column of its own, with the content beside it. */
  split?: boolean;
  children: ReactNode;
  className?: string;
}

/** A titled part of a page, with the same spacing everywhere. */
export function Section({
  id,
  title,
  intro,
  tone,
  split = false,
  children,
  className,
}: SectionProps) {
  const heading = (
    <div className={split ? "self-start lg:sticky lg:top-28 lg:col-span-4" : "mb-10 lg:mb-14"}>
      <h2 id={`${id}-title`} className={cn("display-3", !split && "max-w-4xl")}>
        {title}
      </h2>
      {intro ? <p className="mt-5 max-w-2xl text-muted">{intro}</p> : null}
    </div>
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("band", tone && `on-${tone}`, className)}
    >
      <div className={cn("wrap", split && "grid gap-x-12 gap-y-8 lg:grid-cols-12")}>
        {heading}
        {split ? <div className="min-w-0 lg:col-span-8">{children}</div> : children}
      </div>
    </section>
  );
}
