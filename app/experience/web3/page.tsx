import type { Metadata } from "next";
import { ExperienceTabs, ExperienceTimeline } from "@/components/sections/experience";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Columns } from "@/components/ui/columns";
import { LastUpdated } from "@/components/ui/last-updated";
import { NextPage } from "@/components/ui/next-page";
import { PageHeader } from "@/components/ui/page-header";
import { ProseSection } from "@/components/ui/prose-section";
import { Section } from "@/components/ui/section";
import { pages, skillGroups, uniqueLabs, web3Experience, web3Intro } from "@/data/portfolio";
import { companyFacts, partnerStats, tier1Partners } from "@/data/unique-labs";
import { buildPageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

const page = pages.web3;
const skills = skillGroups.find((group) => group.id === "blockchain");

export const metadata: Metadata = pageMetadata(page);

export default function Web3Page() {
  return (
    <>
      <JsonLd data={buildPageJsonLd({ page, parents: [pages.experience] })} />
      <PageHeader page={page} parents={[pages.experience]}>
        <ExperienceTabs active="web3" />
      </PageHeader>
      <Section id="web3-experience" title="Roles">
        <ExperienceTimeline entries={web3Experience} />
      </Section>
      <ProseSection id="koc" copy={web3Intro} />

      {/* The full partner list lives on the Unique Labs website. */}
      <Section
        id="partnerships"
        title={`${partnerStats.total} partners through ${uniqueLabs.name}`}
        tone="ink"
        split
      >
        <p className="statement">
          {partnerStats.tier1} of them Tier 1, as of{" "}
          <time dateTime={partnerStats.updated.dateTime}>{partnerStats.updated.label}</time>:{" "}
          {tier1Partners
            .slice(0, 12)
            .map((partner) => partner.name)
            .join(", ")}{" "}
          and more. I worked with them as an ambassador, a KOC or KOL partner, or a campaign
          partner.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={`${pages.uniqueLabs.href}#partners-title`}>
            Tier 1 partners and journey
          </ButtonLink>
          <ButtonLink href={companyFacts.pages.partnerships} variant="line">
            All partners on uniquelabs.org
          </ButtonLink>
        </div>
      </Section>

      <Section id="services" title={`${uniqueLabs.name} services`}>
        <Columns
          cols={4}
          items={uniqueLabs.whatWeBuild.map((service) => ({
            title: service.title,
            href: service.href,
            text: service.description,
          }))}
        />
      </Section>
      {skills ? (
        <Section id="web3-skills" title={skills.title} split>
          <p className="statement">{skills.skills.join(", ")}</p>
          <LastUpdated href={page.href} className="mt-10" />
        </Section>
      ) : null}
      <NextPage page={pages.uniqueLabs} />
    </>
  );
}
