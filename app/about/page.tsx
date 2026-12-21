import type { Metadata } from "next";
import { AboutBody, AboutHighlights } from "@/components/sections/about";
import { KeepExploring } from "@/components/sections/explore";
import { SkillsGrid } from "@/components/sections/skills";
import { JsonLd } from "@/components/seo/json-ld";
import { BlockHeading } from "@/components/ui/block-heading";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { about, pages, person } from "@/data/portfolio";
import { buildPageJsonLd, faqNode, ids, organizationNode, personNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

const page = pages.about;

export const metadata: Metadata = pageMetadata(page, { profile: true });

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildPageJsonLd({
          page,
          type: "AboutPage",
          mainEntity: { "@id": ids.person },
          imageRef: ids.portrait,
          nodes: [personNode(), organizationNode(), faqNode(about.faq, page.href)],
        })}
      />
      <PageHeader page={page} />
      <div className="container-page pb-24 sm:pb-28">
        {/* Answer first: a summary that reads well on its own, e.g. when quoted. */}
        <section
          aria-labelledby="in-brief-title"
          className="mb-16 rounded-3xl border border-line bg-elevated p-6 shadow-card sm:mb-20 sm:p-8"
        >
          <h2 id="in-brief-title" className="eyebrow text-accent">
            In brief
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-fg">{about.inBrief}</p>
        </section>

        <AboutBody />

        <section aria-labelledby="highlights-title" className="mt-24 sm:mt-32">
          <BlockHeading
            id="highlights-title"
            eyebrow="Highlights"
            title="Research, education, and Unique Labs"
          />
          <AboutHighlights />
        </section>

        <section aria-labelledby="skills-title" className="mt-24 sm:mt-32">
          <BlockHeading
            id="skills-title"
            eyebrow="Skills"
            title="Skills & methods"
            description="Laboratory techniques, programming tools, and blockchain development I work with."
          />
          <SkillsGrid />
        </section>

        <section aria-labelledby="faq-title" className="mt-24 sm:mt-32">
          <BlockHeading id="faq-title" eyebrow="FAQ" title="Questions people ask" />
          <FaqList items={about.faq} />
        </section>

        <Reveal className="mt-16 flex flex-col gap-6 rounded-[2rem] border border-line p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-fg sm:text-3xl">
              Let’s work together
            </h2>
            <p className="mt-2 max-w-xl text-lg leading-relaxed text-muted">
              Get in touch about research collaborations, Unique Labs projects or technology work.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={pages.contact.href} icon="arrow-right">
              Contact {person.givenName}
            </ButtonLink>
            <ButtonLink href={`mailto:${person.email}`} variant="secondary" icon="mail">
              Email me
            </ButtonLink>
          </div>
        </Reveal>
      </div>
      <KeepExploring current={page.href} />
    </>
  );
}
