import type { Metadata } from "next";
import { ExperienceTabs, ExperienceTimeline } from "@/components/sections/experience";
import { KeepExploring } from "@/components/sections/explore";
import { Web3Aside } from "@/components/sections/web3";
import { BlockHeading } from "@/components/ui/block-heading";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/ui/page-header";
import { ProseBlock } from "@/components/ui/prose-block";
import { pages, uniqueLabs, web3Experience, web3Intro } from "@/data/portfolio";
import { companyFacts, partnerStats, tier1Partners } from "@/data/unique-labs";
import { buildPageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

const page = pages.web3;

export const metadata: Metadata = pageMetadata(page);

export default function Web3Page() {
  return (
    <>
      <JsonLd data={buildPageJsonLd({ page, parents: [pages.experience] })} />
      <PageHeader page={page} parents={[pages.experience]}>
        <ExperienceTabs active="web3" />
      </PageHeader>
      <div className="container-page pb-24 sm:pb-28">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          <section aria-labelledby="web3-experience-title" className="lg:col-span-8">
            <BlockHeading id="web3-experience-title" eyebrow="Web3" title="Roles" />
            <ExperienceTimeline entries={web3Experience} headingLevel="h3" />
          </section>
          <div className="lg:col-span-4">
            <Web3Aside />
          </div>
        </div>

        <div className="mt-24 sm:mt-32">
          <ProseBlock id="koc-title" copy={web3Intro} />
        </div>

        {/* The full partner list lives on the Unique Labs website. */}
        <section
          aria-labelledby="partnerships-title"
          className="mt-24 rounded-3xl border border-line bg-elevated p-6 shadow-card sm:mt-32 sm:p-8"
        >
          <p className="eyebrow text-faint">Partnerships</p>
          <h2
            id="partnerships-title"
            className="mt-2 text-2xl font-semibold tracking-tight text-fg"
          >
            {partnerStats.total} partners through {uniqueLabs.name}
          </h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted">
            {partnerStats.tier1} of them Tier 1, as of{" "}
            <time dateTime={partnerStats.updated.dateTime}>{partnerStats.updated.label}</time>:{" "}
            {tier1Partners
              .slice(0, 12)
              .map((partner) => partner.name)
              .join(", ")}{" "}
            and more. I worked with them as an ambassador, a KOC or KOL partner, or a campaign
            partner.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={`${pages.uniqueLabs.href}#partners-title`} icon="arrow-right">
              Tier 1 partners and journey
            </ButtonLink>
            <ButtonLink href={companyFacts.pages.partnerships} variant="secondary">
              All partners on uniquelabs.org
            </ButtonLink>
          </div>
        </section>
      </div>
      <KeepExploring current={page.href} />
    </>
  );
}
