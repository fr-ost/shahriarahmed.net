import type { Metadata } from "next";
import Image from "next/image";
import { contentIcons } from "@/components/icons";
import { KeepExploring } from "@/components/sections/explore";
import { JsonLd } from "@/components/seo/json-ld";
import { BlockHeading } from "@/components/ui/block-heading";
import { LastUpdated } from "@/components/ui/last-updated";
import { PageHeader } from "@/components/ui/page-header";
import { SmartLink } from "@/components/ui/smart-link";
import { pages } from "@/data/portfolio";
import { workGroups, works, type Work } from "@/data/works";
import { buildPageJsonLd, workListNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { pad2 } from "@/lib/utils";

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
        <nav aria-label="Kinds of work" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {workGroups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-elevated/85 px-4 text-sm text-fg transition-colors hover:border-accent/40 hover:text-accent"
                >
                  {group.title}
                  <span className="text-[0.6875rem] font-medium tabular-nums text-faint">
                    {pad2(group.works.length)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <div className="container-page space-y-20 pb-24 sm:space-y-24 sm:pb-28">
        {workGroups.map((group) => (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-title`}
            tabIndex={-1}
            className="scroll-mt-24 outline-none"
          >
            <BlockHeading
              id={`${group.id}-title`}
              eyebrow={`${pad2(group.works.length)} ${group.works.length === 1 ? "work" : "works"}`}
              title={group.title}
              description={group.description}
              className="mb-8 sm:mb-8"
            />
            <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {group.works.map((work) => (
                <WorkCard key={work.id} work={work} />
              ))}
            </ul>
          </section>
        ))}
        <LastUpdated href={page.href} />
      </div>
      <KeepExploring current={page.href} />
    </>
  );
}

function WorkCard({ work }: { work: Work }) {
  const Icon = contentIcons[work.icon];
  return (
    <li className="flex gap-4 rounded-2xl border border-line bg-elevated p-5 shadow-card">
      {work.image ? (
        <Image
          src={work.image}
          alt=""
          width={40}
          height={40}
          className="size-10 shrink-0 rounded-xl"
        />
      ) : (
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-line bg-bg text-accent">
          <Icon aria-hidden className="size-[1.125rem]" strokeWidth={1.6} />
        </span>
      )}
      <div className="min-w-0">
        <h3 className="font-semibold leading-snug tracking-tight text-fg">
          {work.href ? (
            <SmartLink
              href={work.href}
              className="underline decoration-line-strong decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {work.name}
            </SmartLink>
          ) : (
            work.name
          )}
        </h3>
        <p className="mt-1.5 text-xs text-faint">
          {[work.kind, work.when, work.status].filter(Boolean).join(" · ")}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{work.description}</p>
        {work.links.length ? (
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {work.links.map((link) => (
              <li key={link.href} className="min-w-0">
                <SmartLink
                  href={link.href}
                  className="tap break-words text-sm font-medium text-accent hover:text-fg"
                >
                  {link.label} ↗<span className="sr-only">: {work.name}</span>
                </SmartLink>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </li>
  );
}
