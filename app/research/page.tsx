import type { Metadata } from "next";
import { KeepExploring } from "@/components/sections/explore";
import { LastUpdated } from "@/components/ui/last-updated";
import { PublicationCount, PublicationList } from "@/components/sections/publications";
import { CurrentResearchCard } from "@/components/sections/research";
import { BlockHeading } from "@/components/ui/block-heading";
import { FaqList } from "@/components/ui/faq";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/ui/page-header";
import { ProseBlock } from "@/components/ui/prose-block";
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
      <div className="container-page pb-24 sm:pb-28">
        <ProseBlock id="focus-title" copy={researchIntro} />
        <div className="mt-24 sm:mt-32">
          <CurrentResearchCard />
        </div>

        <section
          id="publications"
          aria-labelledby="publications-title"
          tabIndex={-1}
          className="mt-24 outline-none sm:mt-32"
        >
          <BlockHeading
            id="publications-title"
            eyebrow="Publications"
            title="Published work"
            aside={<PublicationCount />}
          />
          <PublicationList />
        </section>

        <section aria-labelledby="research-faq-title" className="mt-24 sm:mt-32">
          <BlockHeading id="research-faq-title" eyebrow="FAQ" title="Questions about my research" />
          <FaqList items={researchFaq} />
        </section>
        <LastUpdated href={page.href} className="mt-16" />
      </div>
      <KeepExploring current={page.href} />
    </>
  );
}
