import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { GitHubIcon } from "@/components/icons/brand-icons";
import { KeepExploring } from "@/components/sections/explore";
import { LastUpdated } from "@/components/ui/last-updated";
import { RelatedLinks } from "@/components/ui/related-links";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq";
import { Markdown } from "@/components/ui/markdown";
import { PageHeader } from "@/components/ui/page-header";
import { personalProjects } from "@/data/personal-projects";
import { developerFaq, makerFaq, pages, person, uniqueLabs } from "@/data/portfolio";
import { productDetails } from "@/data/product-details";
import { extensions } from "@/data/products";
import { buildPageJsonLd, faqNode, personalProjectNodes, productNode } from "@/lib/json-ld";
import { formatUpdated } from "@/lib/lastmod";
import { pageMetadata } from "@/lib/metadata";
import type { FaqItem, PageMeta, PersonalProject, ProductDetail, ProjectItem } from "@/lib/types";
import { prettyUrl } from "@/lib/utils";

/**
 * One page for each Unique Labs extension (data/products.ts) and each
 * personal project (data/personal-projects.ts). The layout is the same; who
 * publishes it, where to get it and what it is built with differ.
 */

interface Params {
  slug: string;
}

const pricing: Record<ProductDetail["pricing"], string | null> = {
  FREE: "Free",
  FREEMIUM: "Free, with paid features",
  PAID: "Paid",
  UNSPECIFIED: null,
};

const stage: Record<ProductDetail["stage"], string> = {
  AVAILABLE: "Available",
  BETA: "Beta",
  COMING_SOON: "Coming soon",
  PRIVATE: "Private use",
  DISCONTINUED: "Discontinued",
};

interface Project {
  item: ProjectItem;
  detail?: ProductDetail;
  /** Set for personal projects, which Unique Labs does not publish. */
  personal?: PersonalProject;
}

function projectBySlug(slug: string): Project | null {
  const personal = personalProjects.find((project) => project.slug === slug);
  if (personal) return { item: personal, detail: personal.detail, personal };
  const item = extensions.find((product) => product.slug === slug);
  return item ? { item, detail: productDetails[slug] } : null;
}

function pageFor({ item, personal }: Project): PageMeta {
  return {
    href: `/projects/${item.slug}`,
    label: item.name,
    eyebrow: personal?.kind ?? "Chrome extension",
    title: item.name,
    description: item.tagline ?? item.description,
    seoTitle: personal?.seoTitle ?? `${item.name} | Chrome Extension by ${person.name}`,
    seoDescription: item.seoDescription,
  };
}

/** The facts beside the text, most important first. */
function factsFor({ detail, personal }: Project): { label: string; value: ReactNode }[] {
  const developer = {
    label: "Developer",
    value: <Link href={pages.about.href}>{person.name}</Link>,
  };
  if (personal) {
    return [
      developer,
      { label: "Type", value: personal.kind },
      { label: "Runs on", value: personal.platform },
      { label: "Built with", value: personal.stack.join(", ") },
      {
        label: "Latest code",
        value: <time dateTime={personal.updated}>{formatUpdated(personal.updated)}</time>,
      },
    ];
  }
  const price = detail ? pricing[detail.pricing] : null;
  return [
    developer,
    { label: "Publisher", value: <Link href={pages.uniqueLabs.href}>{uniqueLabs.name}</Link> },
    { label: "Platform", value: "Chrome extension" },
    ...(price ? [{ label: "Price", value: price }] : []),
    ...(detail ? [{ label: "Status", value: stage[detail.stage] }] : []),
  ];
}

export function generateStaticParams(): Params[] {
  return [...extensions, ...personalProjects].flatMap((item) =>
    item.slug ? [{ slug: item.slug }] : [],
  );
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const project = projectBySlug((await params).slug);
  if (!project) return {};
  return pageMetadata(pageFor(project), { image: project.detail?.cover });
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const project = projectBySlug((await params).slug);
  if (!project) notFound();
  const { item, detail, personal } = project;
  const page = pageFor(project);
  const nodes = personal
    ? personalProjectNodes(personal, page.href)
    : [productNode(item, detail, page.href)];
  const softwareId = { "@id": nodes[0]["@id"] };
  const siblings: ProjectItem[] = personal ? personalProjects : extensions;
  const others = siblings.filter((other) => other.slug !== item.slug);
  // Who made it is asked on its own by search engines and assistants.
  const faqs: FaqItem[] = [
    personal ? makerFaq(personal) : developerFaq(item.name),
    ...(detail?.faqs ?? []),
  ];

  const facts = factsFor(project);
  const links = [
    ...(item.page ? [{ label: "Product website", href: item.page.href }] : []),
    ...(item.href ? [{ label: item.linkLabel, href: item.href }] : []),
    ...(detail?.privacyPolicy ? [{ label: "Privacy policy", href: detail.privacyPolicy }] : []),
    ...(detail?.support ? [{ label: "Support", href: detail.support }] : []),
  ];

  return (
    <>
      <JsonLd
        data={buildPageJsonLd({
          page,
          parents: [pages.projects],
          type: "ItemPage",
          about: softwareId,
          mainEntity: softwareId,
          nodes: [...nodes, faqNode(faqs, page.href)],
        })}
      />
      <PageHeader page={page} parents={[pages.projects]}>
        <p className="mt-5 text-base text-muted [&_a]:font-medium [&_a]:text-fg [&_a]:underline [&_a]:decoration-line-strong [&_a]:underline-offset-4 [&_a:hover]:decoration-accent">
          {personal ? (
            <>
              A personal project, built by <Link href={pages.about.href}>{person.name}</Link>
            </>
          ) : (
            <>
              Developed by <Link href={pages.about.href}>{person.name}</Link> at{" "}
              <Link href={pages.uniqueLabs.href}>{uniqueLabs.name}</Link>
            </>
          )}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {item.icon ? (
            <Image
              src={item.icon}
              alt=""
              width={48}
              height={48}
              className="mr-1 size-12 rounded-xl"
            />
          ) : null}
          {item.page ? (
            <ButtonLink href={item.page.href}>Visit {prettyUrl(item.page.href)}</ButtonLink>
          ) : null}
          {item.href ? (
            <ButtonLink
              href={item.href}
              variant={personal ? "primary" : "secondary"}
              leadingIcon={personal ? <GitHubIcon size={16} /> : undefined}
            >
              {item.linkLabel}
            </ButtonLink>
          ) : null}
          {item.status ? (
            <span className="eyebrow rounded-full border border-line px-3 py-1.5 text-faint">
              {item.status}
            </span>
          ) : null}
        </div>
      </PageHeader>

      <div className="container-page pb-24 sm:pb-28">
        {detail?.cover ? (
          <Image
            src={detail.cover.src}
            alt={detail.cover.alt}
            width={detail.cover.width}
            height={detail.cover.height}
            priority
            className="h-auto w-full rounded-3xl border border-line shadow-card"
          />
        ) : null}

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <article className="lg:col-span-8">
            {detail?.whatIs ? (
              // Answer first: a summary that reads well on its own, e.g. when quoted.
              <section
                aria-labelledby="what-is-title"
                className="mb-14 rounded-3xl border border-line bg-elevated p-6 shadow-card sm:p-8"
              >
                <h2 id="what-is-title" className="eyebrow text-accent">
                  What is {item.name}?
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-fg">{detail.whatIs}</p>
                {detail.audience ? (
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    <span className="font-medium text-fg">Who it’s for:</span> {detail.audience}
                  </p>
                ) : null}
              </section>
            ) : null}
            <h2 className="text-3xl font-semibold tracking-tight text-fg">About {item.name}</h2>
            <div className="mt-6">
              {detail ? <Markdown text={detail.description} /> : <p>{item.description}</p>}
            </div>

            {detail?.features.length ? (
              <section aria-labelledby="features-title" className="mt-14">
                <h2 id="features-title" className="text-3xl font-semibold tracking-tight text-fg">
                  Features
                </h2>
                <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {detail.features.map((feature) => (
                    <li
                      key={feature.title}
                      className="rounded-2xl border border-line bg-elevated p-5 shadow-card"
                    >
                      <h3 className="font-semibold tracking-tight text-fg">{feature.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {feature.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {detail?.screenshots?.length ? (
              <section aria-labelledby="screenshots-title" className="mt-14">
                <h2
                  id="screenshots-title"
                  className="text-3xl font-semibold tracking-tight text-fg"
                >
                  Screenshots
                </h2>
                {detail.screenshotsNote ? (
                  <p className="mt-3 text-sm text-muted">{detail.screenshotsNote}</p>
                ) : null}
                {/* The first screenshot full width, the rest two by two. */}
                <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {detail.screenshots.map((shot, index) => (
                    <li key={shot.src} className={index === 0 ? "sm:col-span-2" : undefined}>
                      <figure>
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          width={shot.width}
                          height={shot.height}
                          loading="lazy"
                          sizes={
                            index === 0
                              ? "(min-width: 1024px) 760px, 100vw"
                              : "(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                          }
                          className="h-auto w-full rounded-2xl border border-line bg-elevated shadow-card"
                        />
                        {shot.caption ? (
                          <figcaption className="mt-3 text-sm text-muted">
                            {shot.caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section aria-labelledby="faq-title" className="mt-14">
              <h2 id="faq-title" className="text-3xl font-semibold tracking-tight text-fg">
                Questions about {item.name}
              </h2>
              <FaqList items={faqs} layout="stacked" className="mt-6" />
            </section>
          </article>

          <aside aria-label={`${item.name} at a glance`} className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <dl className="divide-y divide-line rounded-3xl border border-line bg-elevated shadow-card">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-4 px-5 py-3.5"
                  >
                    <dt className="eyebrow shrink-0 text-faint">{fact.label}</dt>
                    <dd className="text-right text-sm font-medium text-fg [&_a]:underline [&_a]:decoration-line-strong [&_a]:underline-offset-4 [&_a:hover]:decoration-accent">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
              {links.length ? (
                <nav
                  aria-label={`${item.name} links`}
                  className="rounded-3xl border border-line p-5"
                >
                  <p className="eyebrow text-faint">Links</p>
                  <ul className="mt-3 space-y-2.5">
                    {links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tap text-sm font-medium text-accent hover:text-fg"
                        >
                          {link.label} ↗<span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}
              <RelatedLinks
                label={`More about ${item.name}’s developer`}
                links={[
                  personal
                    ? { label: `About ${person.name}`, href: pages.about.href }
                    : { label: `About ${uniqueLabs.name}`, href: pages.uniqueLabs.href },
                  { label: `${person.name}’s experience`, href: pages.experience.href },
                  { label: "All projects", href: pages.projects.href },
                  { label: "All works", href: pages.works.href },
                ]}
              />
            </div>
          </aside>
        </div>

        <section aria-labelledby="more-products-title" className="mt-20">
          <h2 id="more-products-title" className="text-2xl font-semibold tracking-tight text-fg">
            {personal ? "More personal projects" : `More from ${uniqueLabs.name}`}
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((other) => (
              <li key={other.name}>
                <Link
                  href={`/projects/${other.slug}`}
                  className="flex h-full items-center gap-3 rounded-2xl border border-line bg-elevated p-3 transition-colors hover:border-accent/40"
                >
                  {other.icon ? (
                    <Image
                      src={other.icon}
                      alt=""
                      width={36}
                      height={36}
                      className="size-9 rounded-lg"
                    />
                  ) : null}
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-fg">
                      {other.name}
                    </span>
                    <span className="block truncate text-xs text-muted">{other.tagline}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <LastUpdated href={page.href} className="mt-16" />
      </div>
      <KeepExploring current={pages.projects.href} />
    </>
  );
}
