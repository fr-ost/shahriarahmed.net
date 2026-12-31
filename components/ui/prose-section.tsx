import { Markdown } from "@/components/ui/markdown";
import { Section } from "@/components/ui/section";
import type { ProseCopy } from "@/lib/types";

/** Terms and what they mean, in two columns from tablets up. */
export function TermList({ terms }: { terms: { term: string; definition: string }[] }) {
  return (
    <dl className="grid gap-x-10 sm:grid-cols-2">
      {terms.map((term) => (
        <div key={term.term} className="border-t border-line py-4">
          <dt className="font-semibold">{term.term}</dt>
          <dd className="small mt-1 text-muted">{term.definition}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * A titled block of running text, with an optional list of terms. The
 * paragraphs accept the Markdown subset of components/ui/markdown.tsx, so
 * they can link to other pages.
 */
export function ProseSection({
  id,
  copy,
  tone,
}: {
  id: string;
  copy: ProseCopy;
  tone?: "soft" | "ink" | "sun";
}) {
  return (
    <Section id={id} title={copy.title} tone={tone} split>
      <Markdown text={copy.paragraphs.join("\n\n")} />
      {copy.terms?.length ? (
        <>
          {copy.termsTitle ? <h3 className="title mb-5 mt-14">{copy.termsTitle}</h3> : null}
          <TermList terms={copy.terms} />
        </>
      ) : null}
    </Section>
  );
}
