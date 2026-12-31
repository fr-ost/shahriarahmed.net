import type { FaqItem } from "@/lib/types";

/**
 * Questions and answers as plain, visible text. Pair it with `faqNode()`
 * (lib/json-ld.ts) so the same answers are marked up as FAQPage.
 */
export function FaqList({
  items,
  headingLevel: Heading = "h3",
}: {
  items: FaqItem[];
  headingLevel?: "h3" | "h4";
}) {
  return (
    <div className="rows">
      {items.map((item) => (
        <div key={item.question} lang={item.lang} className="py-7">
          <Heading className="title">{item.question}</Heading>
          <p className="mt-2 max-w-3xl text-muted">{item.answer}</p>
        </div>
      ))}
    </div>
  );
}
