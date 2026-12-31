import type { Metadata } from "next";
import { LegalDocument } from "@/components/ui/legal-document";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/ui/page-header";
import { dmcaPolicy, dmcaUpdated } from "@/data/legal";
import { pages } from "@/data/portfolio";
import { buildPageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

const page = pages.dmca;

export const metadata: Metadata = pageMetadata(page);

export default function DmcaPage() {
  return (
    <>
      <JsonLd data={buildPageJsonLd({ page })} />
      <PageHeader page={page} />
      <LegalDocument sections={dmcaPolicy} updated={dmcaUpdated} />
    </>
  );
}
