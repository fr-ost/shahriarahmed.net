import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { AtAGlance, Part, WithAside } from "@/components/ui/at-a-glance";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { Columns } from "@/components/ui/columns";
import type { Fact } from "@/components/ui/facts";
import { FaqList } from "@/components/ui/faq";
import { LastUpdated } from "@/components/ui/last-updated";
import { LinkList } from "@/components/ui/link-list";
import { Markdown } from "@/components/ui/markdown";
import { PageHeader } from "@/components/ui/page-header";
import { AppIcon, Cover, Img } from "@/components/ui/picture";
import { SmartLink } from "@/components/ui/smart-link";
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
    title: item.name,
    description: item.tagline ?? item.description,
    seoTitle: personal?.seoTitle ?? `${item.name} | Chrome Extension by ${person.name}`,
    seoDescription: item.seoDescription,
  };
}

/** The facts beside the text, most important first. */
function factsFor({ detail, personal }: Project): Fact[] {
  const developer = {
    label: "Developer",
    value: <TextLink href={pages.about.href}>{person.name}</TextLink>,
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
    {
      label: "Publisher",
      value: <TextLink href={pages.uniqueLabs.href}>{uniqueLabs.name}</TextLink>,
    },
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
      <PageHeader page={page} parents={[pages.projects]} art={null} icon={item.icon}>
        <p className="mt-4 text-muted">
          {item.status ? `${item.status}. ` : ""}
          {personal ? (
            <>
              A personal project, built by{" "}
              <TextLink href={pages.about.href}>{person.name}</TextLink>
            </>
          ) : (
            <>
              Developed by <TextLink href={pages.about.href}>{person.name}</TextLink> at{" "}
              <TextLink href={pages.uniqueLabs.href}>{uniqueLabs.name}</TextLink>
            </>
          )}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {item.page ? (
            <ButtonLink href={item.page.href}>Visit {prettyUrl(item.page.href)}</ButtonLink>
          ) : null}
          {item.href ? (
            <ButtonLink href={item.href} variant={item.page ? "line" : "fill"}>
              {item.linkLabel}
            </ButtonLink>
          ) : null}
        </div>
      </PageHeader>

      {detail?.cover ? (
        <div className="wrap mt-12 lg:mt-16">
          <Cover
            image={detail.cover}
            priority
            sizes="(min-width: 80rem) 1200px, 94vw"
            style={{ viewTransitionName: `cover-${item.slug}` }}
          />
        </div>
      ) : null}

      <div className="mt-16 lg:mt-24">
        <WithAside
          label={`${item.name} at a glance`}
          aside={
            <>
              <AtAGlance items={facts} />
              <LinkList label={`${item.name} links`} title="Links" links={links} />
              <LinkList
                label={`More about ${item.name}’s developer`}
                title="On this site"
                links={[
                  personal
                    ? { label: `About ${person.name}`, href: pages.about.href }
                    : { label: `About ${uniqueLabs.name}`, href: pages.uniqueLabs.href },
                  { label: `${person.name}’s experience`, href: pages.experience.href },
                  { label: "All projects", href: pages.projects.href },
                  { label: "All works", href: pages.works.href },
                ]}
              />
            </>
          }
        >
          {detail?.whatIs ? (
            // Answer first: a summary that reads well on its own, e.g. when quoted.
            <Part id="what-is-title" title={`What is ${item.name}?`}>
              <p className="statement">{detail.whatIs}</p>
              {detail.audience ? (
                <p className="mt-5 text-muted">
                  <strong>Who it’s for:</strong> {detail.audience}
                </p>
              ) : null}
            </Part>
          ) : null}

          <Part id="about-title" title={`About ${item.name}`}>
            {detail ? <Markdown text={detail.description} /> : <p>{item.description}</p>}
          </Part>

          {detail?.features.length ? (
            <Part id="features-title" title="Features">
              <Columns
                cols={2}
                className="mt-7"
                items={detail.features.map((feature) => ({
                  title: feature.title,
                  text: feature.description,
                }))}
              />
            </Part>
          ) : null}

          {detail?.screenshots?.length ? (
            <Part id="screenshots-title" title="Screenshots">
              {detail.screenshotsNote ? (
                <p className="text-muted">{detail.screenshotsNote}</p>
              ) : null}
              {/* The first screenshot full width, the rest two by two. */}
              <ul className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2">
                {detail.screenshots.map((shot, index) => (
                  <li key={shot.src} className={index === 0 ? "sm:col-span-2" : undefined}>
                    <figure>
                      <Img
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        className="w-full rounded-xl border border-line"
                      />
                      {shot.caption ? (
                        <figcaption className="small mt-3 text-muted">{shot.caption}</figcaption>
                      ) : null}
                    </figure>
                  </li>
                ))}
              </ul>
            </Part>
          ) : null}

          <Part id="faq-title" title={`Questions about ${item.name}`}>
            <FaqList items={faqs} />
          </Part>
          <LastUpdated href={page.href} />
        </WithAside>
      </div>

      <section aria-labelledby="more-products-title" className="band on-soft">
        <div className="wrap">
          <h2 id="more-products-title" className="display-3">
            {personal ? "More personal projects" : `More from ${uniqueLabs.name}`}
          </h2>
          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((other) => (
              <li key={other.name}>
                <SmartLink href={`/projects/${other.slug}`} className="flex items-start gap-3.5">
                  {other.icon ? <AppIcon src={other.icon} size={48} /> : null}
                  <span className="min-w-0">
                    <span className="title link-quiet block">{other.name}</span>
                    <span className="small mt-0.5 block text-muted">{other.tagline}</span>
                  </span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
