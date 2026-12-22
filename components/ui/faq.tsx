import type { FaqItem } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FaqListProps {
  items: FaqItem[];
  headingLevel?: "h3" | "h4";
  /** `split` puts question and answer side by side on large screens. */
  layout?: "split" | "stacked";
  className?: string;
}

/**
 * Questions and answers as plain, visible text. Pair it with `faqNode()`
 * (lib/json-ld.ts) so the same answers are marked up as FAQPage.
 */
export function FaqList({
  items,
  headingLevel: Heading = "h3",
  layout = "split",
  className,
}: FaqListProps) {
  const split = layout === "split";
  return (
    <div className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((item) => (
        <div
          key={item.question}
          lang={item.lang}
          className={cn(
            "grid grid-cols-1",
            split ? "gap-3 py-7 lg:grid-cols-12 lg:gap-12" : "gap-2 py-6",
          )}
        >
          <Heading
            className={cn(
              "font-semibold tracking-tight text-fg",
              split ? "text-lg lg:col-span-5" : "text-base sm:text-lg",
            )}
          >
            {item.question}
          </Heading>
          <p className={cn("leading-relaxed text-muted", split && "lg:col-span-7")}>
            {item.answer}
          </p>
        </div>
      ))}
    </div>
  );
}
