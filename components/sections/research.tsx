import { ButtonLink } from "@/components/ui/button";
import { Facts } from "@/components/ui/facts";
import { Section } from "@/components/ui/section";
import { currentResearch } from "@/data/portfolio";

/** Details withheld until publication. */
const withheld = ["Research objective", "Biological model", "Current status"];

/** Current research: what can be said while it is confidential. */
export function CurrentResearch() {
  return (
    <Section
      id="current-research"
      title={currentResearch.label}
      intro={currentResearch.context}
      tone="ink"
      split
    >
      <p className="statement">{currentResearch.title}</p>
      <p className="mt-4 max-w-2xl text-muted">{currentResearch.description}</p>
      <Facts
        className="mt-10"
        items={[
          { label: "Research areas", value: currentResearch.areas.join(", ") },
          ...withheld.map((label) => ({ label, value: "After publication" })),
        ]}
      />
      <p className="mt-8">
        <ButtonLink href="#publications">See published work</ButtonLink>
      </p>
    </Section>
  );
}
