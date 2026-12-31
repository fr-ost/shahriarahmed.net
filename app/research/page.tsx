import type { Metadata } from "next";
import { PublicationList } from "@/components/sections/publications";
import { CurrentResearch } from "@/components/sections/research";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqList } from "@/components/ui/faq";
import { LastUpdated } from "@/components/ui/last-updated";
import { NextPage } from "@/components/ui/next-page";
import { PageHeader } from "@/components/ui/page-header";
import { ProseSection } from "@/components/ui/prose-section";
import { Section } from "@/components/ui/section";
import { pages, researchFaq, researchIntro } from "@/data/portfolio";
import { articleNodes, buildPageJsonLd, faqNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

const page = pages.research;

export const metadata: Metadata = pageMetadata(page);

export default function ResearchPage() {
  return (
    <>
      <JsonLd
        data={buildPageJsonLd({
          page,
          type: "CollectionPage",
          nodes: [...articleNodes(), faqNode(researchFaq, page.href)],
        })}
      />
      <PageHeader page={page} />
      <ProseSection id="focus" copy={researchIntro} />
      <CurrentResearch />
      <Section id="publications" title="Published work">
        <PublicationList />
      </Section>
      <Section id="research-faq" title="Questions about my research" split>
        <FaqList items={researchFaq} />
        <LastUpdated href={page.href} className="mt-10" />
      </Section>
      <NextPage page={pages.projects} />
    </>
  );
}
