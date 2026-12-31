import type { Metadata } from "next";
import { AboutBody, AboutHighlights, AboutProfile } from "@/components/sections/about";
import { SkillsGrid } from "@/components/sections/skills";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq";
import { NextPage } from "@/components/ui/next-page";
import { keepNamesTogether } from "@/components/ui/names";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { PortraitPlate } from "@/components/visuals/portrait-plate";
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
      <PageHeader
        page={page}
        className="has-portrait"
        art={<PortraitPlate sizes="(min-width: 60rem) min(36vw, 480px), 80vw" />}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={pages.cv.href}>See my CV</ButtonLink>
          <ButtonLink href={pages.contact.href} variant="line">
            Contact
          </ButtonLink>
        </div>
      </PageHeader>

      {/* Answer first: a summary that reads well on its own, e.g. when quoted. */}
      <Section id="in-brief" title="In brief" split>
        <p className="statement">{keepNamesTogether(about.inBrief)}</p>
      </Section>
      <Section id="background" title="Background" split>
        <AboutBody />
      </Section>
      <Section id="profile" title="Profile" tone="soft" split>
        <AboutProfile />
      </Section>
      <Section id="highlights" title="Research, education, and Unique Labs">
        <AboutHighlights />
      </Section>
      <Section
        id="skills"
        title="Skills & methods"
        intro="Laboratory techniques, programming tools, and blockchain development I work with."
      >
        <SkillsGrid />
      </Section>
      <Section id="faq" title="Questions people ask" split>
        <FaqList items={about.faq} />
      </Section>
      <Section
        id="work-together"
        title="Let’s work together"
        intro="Get in touch about research collaborations, Unique Labs projects or technology work."
        tone="sun"
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={pages.contact.href}>Contact {person.givenName}</ButtonLink>
          <ButtonLink href={`mailto:${person.email}`} variant="line">
            Email me
          </ButtonLink>
        </div>
      </Section>
      <NextPage page={pages.research} />
    </>
  );
}
