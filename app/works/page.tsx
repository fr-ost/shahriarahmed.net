import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { TextLink } from "@/components/ui/button";
import { LastUpdated } from "@/components/ui/last-updated";
import { JumpLinks } from "@/components/ui/link-list";
import { NextPage } from "@/components/ui/next-page";
import { PageHeader } from "@/components/ui/page-header";
import { AppIcon } from "@/components/ui/picture";
import { Section } from "@/components/ui/section";
import { SmartLink } from "@/components/ui/smart-link";
import { pages } from "@/data/portfolio";
import { workGroups, works, type Work } from "@/data/works";
import { buildPageJsonLd, workListNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

/** Every published work in one list, from data/works.ts. */

const page = pages.works;

export const metadata: Metadata = pageMetadata(page);

export default function WorksPage() {
  const list = workListNode(works, { href: page.href, name: page.seoTitle });

  return (
    <>
      <JsonLd
        data={buildPageJsonLd({
          page,
          type: "CollectionPage",
          mainEntity: { "@id": list["@id"] },
          nodes: [list],
        })}
      />
      <PageHeader page={page}>
        <JumpLinks
          className="mt-8"
          items={workGroups.map((group) => ({
            id: group.id,
            label: group.title,
            count: group.works.length,
          }))}
        />
      </PageHeader>
      {workGroups.map((group) => (
        <Section key={group.id} id={group.id} title={group.title} intro={group.description} split>
          <ul className="rows">
            {group.works.map((work) => (
              <WorkEntry key={work.id} work={work} />
            ))}
          </ul>
        </Section>
      ))}
      <LastUpdated href={page.href} className="wrap mt-12" />
      <NextPage page={pages.experience} />
    </>
  );
}

function WorkEntry({ work }: { work: Work }) {
  return (
    <li className="flex gap-5 py-6">
      {work.image ? <AppIcon src={work.image} size={52} className="mt-1" /> : null}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8">
          <h3 className="title min-w-0">
            {work.href ? (
              <SmartLink href={work.href} className="link-quiet">
                {work.name}
              </SmartLink>
            ) : (
              work.name
            )}
          </h3>
          <p className="small text-faint">
            {[work.kind, work.when, work.status].filter(Boolean).join(", ")}
          </p>
        </div>
        <p className="mt-1 text-muted">{work.description}</p>
        {work.links.length ? (
          <ul className="small mt-2 flex flex-wrap gap-x-6 gap-y-1">
            {work.links.map((link) => (
              <li key={link.href} className="min-w-0 break-words">
                <TextLink href={link.href}>
                  {link.label}
                  <span className="sr-only">: {work.name}</span>
                </TextLink>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </li>
  );
}
