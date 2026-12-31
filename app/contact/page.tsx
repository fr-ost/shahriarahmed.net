import type { Metadata } from "next";
import { ContactTopics, EmailLine, ProfileGroups } from "@/components/sections/contact";
import { JsonLd } from "@/components/seo/json-ld";
import { NextPage } from "@/components/ui/next-page";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { contact, pages } from "@/data/portfolio";
import { buildPageJsonLd, ids, personNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

const page = pages.contact;

export const metadata: Metadata = pageMetadata(page);

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildPageJsonLd({
          page,
          type: "ContactPage",
          mainEntity: { "@id": ids.person },
          nodes: [personNode()],
        })}
      />
      <PageHeader page={page} tone="sun">
        <div className="mt-10">
          <EmailLine />
        </div>
      </PageHeader>
      <div className="band">
        <div className="wrap">
          <ProfileGroups />
        </div>
      </div>
      <Section id="topics" title="What to get in touch about" intro={contact.text}>
        <ContactTopics />
      </Section>
      <NextPage page={pages.about} />
    </>
  );
}
