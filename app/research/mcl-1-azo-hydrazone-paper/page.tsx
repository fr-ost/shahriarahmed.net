import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/json-ld";
import { AtAGlance, Part, WithAside } from "@/components/ui/at-a-glance";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import type { Fact } from "@/components/ui/facts";
import { LastUpdated } from "@/components/ui/last-updated";
import { NextPage } from "@/components/ui/next-page";
import { PageHeader } from "@/components/ui/page-header";
import { Pdpmp } from "@/components/visuals/pdpmp";
import { pages, person, publications } from "@/data/portfolio";
import { absolute, buildPageJsonLd, dateModified, dateTime, ids } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

/**
 * Plain-language explainer of the 2026 Journal of Molecular Structure paper.
 * Every finding here is taken from the paper's published abstract; nothing
 * is added beyond it, and the Mcl-1 result is presented as the prediction
 * it is.
 */

const page = pages.researchPaper;
const paper = publications.find((publication) => publication.id === "molstruc-2026-146299")!;
const authors = paper.authors ?? [];
const position = authors.findIndex((author) => author.includes(person.name)) + 1;
const correspondingAuthor = "Prof. Md. Rabiul Karim";

/** Date this explainer was first published on the site. */
const explainerPublished = "2026-11-22";

export const metadata: Metadata = pageMetadata(page);

/** Units of 10 to the power of −31 esu, as in the paper. */
const esu = (value: string) => (
  <>
    {value} × 10<sup>−31</sup> esu
  </>
);

const keyNumbers: { id: string; value: ReactNode; label: ReactNode }[] = [
  {
    id: "beta",
    value: esu("537"),
    label: (
      <>
        First hyperpolarizability (β<sub>total</sub>) of PDPMP
      </>
    ),
  },
  {
    id: "urea",
    value: "About 69×",
    label: <>Urea, a standard reference ({esu("7.803")})</>,
  },
  {
    id: "nitroaniline",
    value: "About 3.5×",
    label: <>p-Nitroaniline, another reference ({esu("155")})</>,
  },
  { id: "solvents", value: "Up to 3×", label: "Higher again in polar solvents" },
];

const glossary: { term: string; definition: string }[] = [
  {
    term: "Azo-hydrazone",
    definition:
      "A family of organic molecules with nitrogen-nitrogen linkages that can switch between two related forms. Many dyes belong to it.",
  },
  {
    term: "Nonlinear optics (NLO)",
    definition:
      "How a material responds to intense light in ways that are not simply proportional to it. This is the basis of many laser and photonics technologies.",
  },
  {
    term: "First hyperpolarizability (β)",
    definition:
      "A number that measures a molecule’s nonlinear optical response. Higher means stronger; it is compared with reference molecules such as urea.",
  },
  {
    term: "Solvatochromism",
    definition:
      "A change in a molecule’s colour, or light absorption, with the solvent around it. “Positive” means absorption shifts to longer wavelengths as the solvent gets more polar.",
  },
  {
    term: "DFT and TD-DFT",
    definition:
      "Density functional theory and its time-dependent form: quantum-chemistry methods for calculating a molecule’s structure, electrons and response to light on a computer.",
  },
  {
    term: "HOMO-LUMO gap",
    definition:
      "The energy between a molecule’s highest occupied and lowest unoccupied orbitals; it relates to how easily the molecule absorbs light and moves charge.",
  },
  {
    term: "Molecular docking",
    definition:
      "A computer method that predicts how a small molecule fits into a protein and how tightly it might bind. It is a prediction, not an experiment.",
  },
  {
    term: "Mcl-1",
    definition:
      "Myeloid cell leukemia 1, a protein that helps cells avoid programmed cell death (apoptosis). Many cancers rely on it, which makes it a drug target.",
  },
  {
    term: "Obatoclax",
    definition:
      "A preclinical drug that targets Mcl-1 and related proteins, used here as the point of comparison.",
  },
];

const citation = `${authors.join(", ")} (2026). ${paper.title}. ${paper.journal} ${paper.volume}, ${paper.articleNumber}. ${paper.url}`;

export default function PaperExplainerPage() {
  const url = absolute(page.href);
  const explainer = {
    "@type": "TechArticle",
    "@id": `${url}#article`,
    headline: page.seoTitle,
    description: page.seoDescription,
    url,
    inLanguage: "en",
    datePublished: dateTime(explainerPublished),
    ...dateModified(page.href),
    author: { "@id": ids.person },
    publisher: { "@id": ids.person },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    about: [
      { "@id": paper.url },
      { "@type": "Thing", name: "Myeloid cell leukemia 1 (Mcl-1)" },
      { "@type": "Thing", name: "Nonlinear optics" },
    ],
    citation: {
      "@type": "ScholarlyArticle",
      "@id": paper.url,
      headline: paper.title,
      url: paper.url,
      identifier: { "@type": "PropertyValue", propertyID: "DOI", value: paper.doi },
      ...(paper.published ? { datePublished: paper.published.dateTime } : {}),
      isPartOf: {
        "@type": "PublicationVolume",
        volumeNumber: paper.volume,
        isPartOf: { "@type": "Periodical", name: paper.journal },
      },
      pagination: paper.articleNumber,
      author: authors.map((name) =>
        name.includes(person.name) ? { "@id": ids.person } : { "@type": "Person", name },
      ),
    },
  };

  const facts: Fact[] = [
    { label: "Journal", value: paper.journal },
    { label: "Volume", value: paper.volume },
    { label: "Article", value: paper.articleNumber },
    ...(paper.published
      ? [
          {
            label: "Published",
            value: <time dateTime={paper.published.dateTime}>{paper.published.label}</time>,
          },
        ]
      : []),
    { label: "Authors", value: authors.length },
    ...(position > 0 ? [{ label: "My position", value: `${position} of ${authors.length}` }] : []),
    { label: "Corresponding", value: correspondingAuthor },
    {
      label: "DOI",
      value: (
        <TextLink href={paper.url} className="break-all">
          {paper.doi}
        </TextLink>
      ),
    },
    ...(paper.preprint
      ? [
          {
            label: "Preprint",
            value: <TextLink href={paper.preprint.url}>{paper.preprint.label}</TextLink>,
          },
        ]
      : []),
  ];

  return (
    <>
      <JsonLd
        data={buildPageJsonLd({
          page,
          parents: [pages.research],
          type: "WebPage",
          about: { "@id": paper.url },
          mainEntity: { "@id": `${url}#article` },
          nodes: [explainer],
        })}
      />
      <PageHeader page={page} parents={[pages.research]} tone="soft">
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={paper.url}>Read the paper</ButtonLink>
          <ButtonLink href={`${pages.research.href}#publications`} variant="line">
            All publications
          </ButtonLink>
        </div>
      </PageHeader>

      <div className="band">
        <WithAside
          label="The paper at a glance"
          aside={
            <div>
              <p className="title">{paper.title}</p>
              <AtAGlance items={facts} className="mt-5" />
            </div>
          }
        >
          <Part id="summary-title" title="The paper in one paragraph">
            <p className="statement">
              We made a new molecule, an azo-hydrazone compound called <strong>PDPMP</strong>, and
              studied it in the lab and on the computer. Its response to intense light, its
              nonlinear optical (NLO) response, came out strong: about 69 times that of urea, a
              standard reference, and higher still in polar solvents. In computer docking against{" "}
              <strong>Mcl-1</strong>, a protein many cancers depend on, it was predicted to bind
              more strongly than the preclinical drug obatoclax. So it may be useful in two ways: as
              an optical material, and as a starting point worth testing against cancer.
            </p>
          </Part>

          <Part id="made-title" title="What we made">
            <figure className="mb-8 rounded-2xl bg-soft p-6 sm:p-10">
              <Pdpmp />
            </figure>
            <div className="prose">
              <p>
                The compound is 4-((E)-phenyldiazenyl)-2-((E)-(2-phenylhydrazono)methyl)phenol,
                PDPMP for short. After synthesis, its structure was confirmed with four standard
                techniques: infrared spectroscopy (FT-IR), ultraviolet-visible spectroscopy
                (UV-Vis), nuclear magnetic resonance (NMR) and liquid chromatography-mass
                spectrometry (LC-MS).
              </p>
            </div>
          </Part>

          <Part id="computed-title" title="How it was studied on the computer">
            <div className="prose">
              <p>
                Its structure, electrons and optical properties were calculated with density
                functional theory (DFT) and time-dependent DFT (TD-DFT), at the B3LYP/6-311++G(d,p)
                level. To see what the surroundings do, the calculations were repeated in solvents
                of different polarity using the IEFPCM solvent model.
              </p>
            </div>
          </Part>

          <Part id="light-title" title="What we found: light and solvents">
            <div className="prose">
              <p>
                The solvent mattered. Its polarity changed how PDPMP absorbs light (its UV-Vis
                spectrum), its HOMO-LUMO gap, how charge moves across the molecule, and how
                efficient its nonlinear optical response is.
              </p>
            </div>
            <ul className="my-9 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {keyNumbers.map((item) => (
                <li key={item.id} className="border-t border-line pt-5">
                  <p className="text-[2.25rem] font-bold leading-none tracking-[-0.03em]">
                    {item.value}
                  </p>
                  <p className="mt-2.5 text-muted">{item.label}</p>
                </li>
              ))}
            </ul>
            <div className="prose">
              <p>
                The response grew up to threefold in polar solvents, with positive solvatochromism.
                Two analyses of its excited states (NTO and TDM) confirmed that the solvent drives
                charge transfer within the molecule, and two more (NBO and RDG) showed how its
                orbitals spread out and which weak, noncovalent interactions hold it together.
              </p>
            </div>
          </Part>

          <Part id="mcl1-title" title="What we found: Mcl-1">
            <div className="prose">
              <p>
                Mcl-1 helps cells escape programmed cell death, and many cancers lean on it to
                survive. That makes blocking it a goal of cancer drug research. We docked PDPMP into
                two published structures of Mcl-1 (Protein Data Bank IDs 4HW3 and 6GL8). The docking
                suggested that PDPMP binds Mcl-1 more strongly than obatoclax, a preclinical drug
                that targets it.
              </p>
              <p>
                <strong>What this does and does not show.</strong> Docking is a computer prediction.
                It is a reason to study PDPMP further as a possible anticancer agent, which is how
                the paper puts it. It is not evidence that it treats cancer.
              </p>
            </div>
          </Part>

          <Part id="matters-title" title="Why it matters">
            <div className="prose">
              <p>
                Strong nonlinear optical molecules are wanted for photonics and laser technology,
                and a molecule whose response can be tuned by its solvent is easier to put to work.
                The paper suggests PDPMP could serve as a dual-function material: optical on one
                side, a candidate Mcl-1 antagonist on the other. It also says both deserve further
                investigation.
              </p>
            </div>
          </Part>

          <Part id="role-title" title="My part">
            <div className="prose">
              <p>
                I am one of the paper’s {authors.length} authors
                {position > 0 ? ` (${ordinal(position)} in the author list)` : ""}. The
                corresponding author is {correspondingAuthor} of the Department of Chemistry,
                University of Rajshahi.
                {paper.presentedAt
                  ? ` The work was also presented at the ${paper.presentedAt}.`
                  : ""}{" "}
                More about my research is on the{" "}
                <TextLink href={pages.research.href}>research page</TextLink> and in my{" "}
                <TextLink href={pages.cv.href}>CV</TextLink>.
              </p>
            </div>
          </Part>

          <Part id="glossary-title" title="Glossary">
            <dl className="rows">
              {glossary.map((item) => (
                <div key={item.term} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[14rem_1fr]">
                  <dt className="font-semibold">{item.term}</dt>
                  <dd className="text-muted">{item.definition}</dd>
                </div>
              ))}
            </dl>
          </Part>

          <Part id="cite-title" title="Cite this paper">
            <p className="max-w-[44rem]">{citation}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CopyButton value={citation} label="Copy citation" />
              <CopyButton value={paper.doi} label="Copy DOI" />
            </div>
          </Part>
          <LastUpdated href={page.href} />
        </WithAside>
      </div>
      <NextPage page={pages.research} />
    </>
  );
}

function ordinal(n: number): string {
  const suffix =
    n % 100 >= 11 && n % 100 <= 13 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] ?? "th");
  return `${n}${suffix}`;
}
