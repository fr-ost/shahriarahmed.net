import { CompanyStats } from "@/components/sections/company";
import { onShelf, ProductShelf } from "@/components/sections/product-shelf";
import { ButtonLink } from "@/components/ui/button";
import { Columns } from "@/components/ui/columns";
import { PortraitDisc } from "@/components/ui/picture";
import { Section } from "@/components/ui/section";
import { pages, person, sections, uniqueLabs } from "@/data/portfolio";
import { extensions, extensionsInWords } from "@/data/products";
import type { UniqueLabsService } from "@/lib/types";

/** The nine covers as rows of two, three and four: the ones named first are the largest. */
const shelfOrder = [
  "unfollowx-pro",
  "growx",
  "unique-pdf",
  "frameshot",
  "twofold",
  "rowlio",
  "scorex",
  "xaicg",
  "uniquefarm",
];
const shelf = [...extensions]
  .sort((a, b) => shelfOrder.indexOf(a.slug ?? "") - shelfOrder.indexOf(b.slug ?? ""))
  .map((item) => onShelf(item));

/** "Nine": the number of extensions at the start of a sentence. */
export const extensionsCapital = extensionsInWords[0].toUpperCase() + extensionsInWords.slice(1);

/** All nine extensions with their covers. */
export function ExtensionShelf({ headingLevel }: { headingLevel?: "h3" | "h4" }) {
  return <ProductShelf items={shelf} rows={[2, 3, 4]} headingLevel={headingLevel} />;
}

/** Services, each linking to its page on the company website. */
export function Services({
  items,
  headingLevel,
}: {
  items: UniqueLabsService[];
  headingLevel?: "h3" | "h4";
}) {
  return (
    <Columns
      cols={4}
      headingLevel={headingLevel}
      items={items.map((service) => ({
        title: service.title,
        href: service.href,
        text: service.description,
      }))}
    />
  );
}

/** Home page: the company, what it does, and the extensions I developed there. */
export function HomeUniqueLabs() {
  return (
    <Section
      {...sections.uniqueLabs}
      tone="ink"
      intro={<span className="lead block max-w-3xl">{uniqueLabs.description}</span>}
    >
      <CompanyStats />
      <h3 className="display-3 mt-20 max-w-3xl">
        {extensionsCapital} Chrome extensions, all of which I developed
      </h3>
      <div className="mt-10">
        <ExtensionShelf headingLevel="h4" />
      </div>
      <h3 className="display-3 mt-20">What the company does</h3>
      <div className="mt-10">
        <Services
          items={uniqueLabs.whatWeBuild.filter((service) => service.core)}
          headingLevel="h4"
        />
      </div>
      <div className="mt-12 flex flex-wrap gap-3">
        <ButtonLink href={pages.uniqueLabs.href}>About Unique Labs</ButtonLink>
        {uniqueLabs.website ? (
          <ButtonLink href={uniqueLabs.website} variant="line">
            Visit uniquelabs.org
          </ButtonLink>
        ) : null}
      </div>
    </Section>
  );
}

/** The founder, linking to the About and Contact pages. */
export function Founder() {
  return (
    <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
      <PortraitDisc sizes="230px" className="mt-6 w-48 shrink-0" />
      <div>
        <h3 className="heading">{uniqueLabs.founderName}</h3>
        <p className="mt-1 font-semibold">{uniqueLabs.founderRole}</p>
        <p className="mt-3 max-w-2xl text-muted">
          {person.field} researcher at the {person.institution}, {person.jobTitle} of{" "}
          {uniqueLabs.name}, and the developer of all {uniqueLabs.products.length} of its Chrome
          extensions.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={pages.about.href} size="s">
            About {person.givenName}
          </ButtonLink>
          <ButtonLink href={pages.contact.href} size="s" variant="line">
            Contact
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
