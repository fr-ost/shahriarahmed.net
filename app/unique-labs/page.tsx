import type { Metadata } from "next";
import {
  CompanyStats,
  Journey,
  LeadershipList,
  PartnersOverview,
} from "@/components/sections/company";
import {
  ExtensionShelf,
  extensionsCapital,
  Founder,
  Services,
} from "@/components/sections/unique-labs";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq";
import { Facts } from "@/components/ui/facts";
import { LastUpdated } from "@/components/ui/last-updated";
import { NextPage } from "@/components/ui/next-page";
import { keepNamesTogether } from "@/components/ui/names";
import { PageHeader } from "@/components/ui/page-header";
import { ProseSection } from "@/components/ui/prose-section";
import { Section } from "@/components/ui/section";
import { pages, person, uniqueLabs, uniqueLabsStory } from "@/data/portfolio";
import { companyFacts, uniqueLabsFaq, uniqueLabsInBrief } from "@/data/unique-labs";
import { buildPageJsonLd, faqNode, ids, organizationNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { mailto, prettyUrl } from "@/lib/utils";

const page = pages.uniqueLabs;
const email = uniqueLabs.contactEmail ?? person.email;

export const metadata: Metadata = pageMetadata(page);

export default function UniqueLabsPage() {
  return (
    <>
      <JsonLd
        data={buildPageJsonLd({
          page,
          type: "AboutPage",
          about: { "@id": ids.organization },
          mainEntity: { "@id": ids.organization },
          nodes: [organizationNode({ full: true }), faqNode(uniqueLabsFaq, page.href)],
        })}
      />
      <PageHeader page={page} tone="ink">
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={mailto(email, `Hello ${uniqueLabs.name}`)}>
            Contact {uniqueLabs.name}
          </ButtonLink>
          {uniqueLabs.website ? (
            <ButtonLink href={uniqueLabs.website} variant="line">
              Visit uniquelabs.org
            </ButtonLink>
          ) : null}
        </div>
      </PageHeader>

      {/* Answer first: a summary that reads well on its own, e.g. when quoted. */}
      <Section id="in-brief" title="In brief" split>
        <p className="statement">{keepNamesTogether(uniqueLabsInBrief)}</p>
        <CompanyStats className="mt-14" />
        <Facts
          className="mt-14"
          items={[
            ...(uniqueLabs.mission ? [{ label: "Mission", value: uniqueLabs.mission }] : []),
            {
              label: "Founded",
              value: `${uniqueLabs.founded}, as ${uniqueLabs.formerName}`,
            },
            {
              label: "Headquarters",
              value: `${companyFacts.headquarters.city}, ${companyFacts.headquarters.country}`,
            },
            { label: "Focus areas", value: uniqueLabs.focusAreas.join(", ") },
            {
              label: "Contact",
              value: <TextLink href={`mailto:${email}`}>{email}</TextLink>,
            },
            ...(uniqueLabs.linkedin
              ? [
                  {
                    label: "LinkedIn",
                    value: <TextLink href={uniqueLabs.linkedin}>{uniqueLabs.name}</TextLink>,
                  },
                ]
              : []),
            ...(uniqueLabs.website
              ? [
                  {
                    label: "Website",
                    value: (
                      <TextLink href={uniqueLabs.website}>{prettyUrl(uniqueLabs.website)}</TextLink>
                    ),
                  },
                ]
              : []),
          ]}
        />
      </Section>

      <Section id="services" title="What Unique Labs does">
        <Services items={uniqueLabs.whatWeBuild} />
      </Section>

      <Section
        id="products"
        tone="soft"
        title={`${extensionsCapital} Chrome extensions, all developed by ${person.name}`}
      >
        <ExtensionShelf />
      </Section>

      <ProseSection id="story" copy={uniqueLabsStory} />

      <Section
        id="journey"
        title="From airdrop hunters to a company"
        intro={
          <>
            How Unique Labs grew, year by year, as told on the company website.{" "}
            <TextLink href={companyFacts.pages.journey}>Journey on uniquelabs.org</TextLink>
          </>
        }
        split
      >
        <Journey />
      </Section>

      <Section id="partners" title="Who we have worked with">
        <PartnersOverview />
      </Section>

      <Section id="leadership" title="The team" split>
        <LeadershipList />
      </Section>

      <Section id="founder" title={`Co-founded by ${person.name}`} tone="soft" split>
        <Founder />
      </Section>

      <Section id="faq" title="Questions about Unique Labs" split>
        <FaqList items={uniqueLabsFaq} />
        <LastUpdated href={page.href} className="mt-10" />
      </Section>
      <NextPage page={pages.web3} />
    </>
  );
}
