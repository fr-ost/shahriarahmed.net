import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { TextLink } from "@/components/ui/button";
import { NextPage } from "@/components/ui/next-page";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { now, nowUpdated, recently, type NowItem } from "@/data/now";
import { pages, person } from "@/data/portfolio";
import { buildPageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

const page = pages.now;

export const metadata: Metadata = pageMetadata(page);

function NowList({ items }: { items: NowItem[] }) {
  return (
    <ul className="rows">
      {items.map((item) => (
        <li key={item.title} className="py-7">
          <h3 className="heading">{item.title}</h3>
          <p className="mt-2 max-w-3xl text-muted">{item.text}</p>
          {item.link ? (
            <p className="mt-3">
              <TextLink href={item.link.href}>{item.link.label}</TextLink>
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export default function NowPage() {
  return (
    <>
      <JsonLd data={buildPageJsonLd({ page })} />
      <PageHeader page={page}>
        <p className="mt-6 text-faint">
          Last updated <time dateTime={nowUpdated.dateTime}>{nowUpdated.label}</time>, in{" "}
          {person.location.city}, {person.location.country}
        </p>
      </PageHeader>
      <Section id="now" title="At the moment" split>
        <NowList items={now} />
      </Section>
      <Section id="recently" title="Recently" split>
        <NowList items={recently} />
        <p className="mt-10 max-w-2xl text-muted">
          This is a “now page”: what I am focused on at this point. For the full picture, see the{" "}
          <TextLink href={pages.about.href}>About</TextLink> page and the{" "}
          <TextLink href={pages.cv.href}>CV</TextLink>.
        </p>
      </Section>
      <NextPage page={pages.projects} />
    </>
  );
}
