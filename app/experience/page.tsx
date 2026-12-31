import type { Metadata } from "next";
import {
  EducationList,
  ExperienceTabs,
  ExperienceTimeline,
} from "@/components/sections/experience";
import { JsonLd } from "@/components/seo/json-ld";
import { LastUpdated } from "@/components/ui/last-updated";
import { NextPage } from "@/components/ui/next-page";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { experience, pages } from "@/data/portfolio";
import { buildPageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

const page = pages.experience;

export const metadata: Metadata = pageMetadata(page);

export default function ExperiencePage() {
  return (
    <>
      <JsonLd data={buildPageJsonLd({ page })} />
      <PageHeader page={page}>
        <ExperienceTabs active="experience" />
      </PageHeader>
      <Section id="roles" title="Roles">
        <ExperienceTimeline entries={experience} />
      </Section>
      <Section id="education" title="Education" split>
        <EducationList />
        <LastUpdated href={page.href} className="mt-10" />
      </Section>
      <NextPage page={pages.web3} />
    </>
  );
}
