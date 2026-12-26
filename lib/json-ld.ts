import {
  disambiguation,
  education,
  experience,
  pages,
  person,
  publications,
  site,
  socials,
  uniqueLabs,
} from "@/data/portfolio";
import { personalProjects } from "@/data/personal-projects";
import { extensions, listNames } from "@/data/products";
import { companyFacts, companySite, founder, leadership, services } from "@/data/unique-labs";
import { pageUpdatedAt } from "@/lib/lastmod";
import { breadcrumbTrail, pageTitle } from "@/lib/pages";
import type {
  BrowserExtension,
  FaqItem,
  ImageAsset,
  PageMeta,
  PersonalProject,
  ProductDetail,
  ProjectItem,
} from "@/lib/types";
import { isExternalHref } from "@/lib/utils";

/**
 * schema.org structured data (JSON-LD). Every page describes itself and
 * points at the same person, website and company by `@id`, so search
 * engines connect the pages, the name variants and the profiles to one
 * entity. Only verified facts from data/portfolio.ts are used.
 */

export const ids = {
  person: `${site.url}/#person`,
  website: `${site.url}/#website`,
  /** The same @id the company website uses, so the two graphs join. */
  organization: `${companySite}/#organization`,
  portrait: `${site.url}/#portrait`,
};

/** The portrait, shared by the Person and the pages about them. */
function portraitNode() {
  return {
    "@type": "ImageObject",
    "@id": ids.portrait,
    url: absolute(person.portrait.src),
    caption: person.portrait.alt,
    width: person.portrait.width,
    height: person.portrait.height,
  };
}

/** Other names for the person: the full name, how databases shorten it, and the Bengali one once set. */
export const alternateNames = [
  person.fullName,
  ...person.indexedAs,
  ...(person.nameBn ? [person.nameBn] : []),
];

/**
 * The person's pages in research databases, found by the paper's DOI and the
 * ORCID iD. For machines only: they repeat what Scholar and ORCID show.
 * SciProfiles is listed on the ORCID record, and BDResNET shows the ORCID iD.
 */
const researchDatabases = [
  "https://www.semanticscholar.org/author/2430392126",
  "https://openalex.org/A5124903136",
  "https://sciprofiles.com/profile/shahriar-bmb",
  "https://bdresnet.green.edu.bd/researchers/shahriar-ahmed-tushar",
];

/** Wikipedia pages that identify institutions unambiguously. */
const institutionSameAs: Record<string, string> = {
  "University of Rajshahi": "https://en.wikipedia.org/wiki/University_of_Rajshahi",
};

/**
 * "2026-12-22" → "2026-12-22T00:00:00Z". Google wants a full date and time
 * with a time zone here; Search Console reports a bare date as an "Invalid
 * datetime value". The site only records days, so this is the start of the
 * day in UTC, the zone formatUpdated() shows.
 */
export const dateTime = (day: string) => (day.includes("T") ? day : `${day}T00:00:00Z`);

/** `dateModified` from the page's `updatedAt` (see lib/lastmod.ts). */
export function dateModified(href: string) {
  const date = pageUpdatedAt(href);
  return date ? { dateModified: dateTime(date) } : {};
}

/** Absolute URL of a page of this site. */
export const absolute = (href: string) => (href === "/" ? site.url : `${site.url}${href}`);

/** The person's website, as given for the Person schema. */
const personUrl = `${site.url}/`;

/** A university, linked to its Wikipedia page where known. */
function university(name: string) {
  return {
    "@type": "CollegeOrUniversity",
    name,
    ...(institutionSameAs[name] ? { sameAs: institutionSameAs[name] } : {}),
  };
}

/** "Jul 2025 to Sep 2026" → { startDate: "2025-07", endDate: "2026-09" }. */
function periodDates(period: string | null) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const parse = (part?: string) => {
    const match = part?.trim().match(/^(?:([A-Z][a-z]{2}) )?(\d{4})$/);
    if (!match) return undefined;
    const month = match[1] ? months.indexOf(match[1]) + 1 : 0;
    return month ? `${match[2]}-${String(month).padStart(2, "0")}` : match[2];
  };
  const [start, end] = (period ?? "").split(" to ");
  const startDate = parse(start);
  const endDate = parse(end);
  return { ...(startDate ? { startDate } : {}), ...(endDate ? { endDate } : {}) };
}

/**
 * Research and student organisations, as roles with their dates. A former
 * role without an end date is left out, so it is never read as current.
 */
function memberships() {
  return experience
    .filter((entry) => ["cbcro", "asm"].includes(entry.id))
    .filter((entry) => !/\(former\)$/.test(entry.role) || periodDates(entry.period).endDate)
    .map((entry) => ({
      "@type": "OrganizationRole",
      roleName: entry.role.replace(/ \(former\)$/, ""),
      ...periodDates(entry.period),
      memberOf: { "@type": "Organization", name: entry.organization },
    }));
}

export function personNode() {
  const sameAs = [
    ...socials
      .filter((social) => social.id !== "email" && social.href)
      .map((social) => social.href),
    ...(uniqueLabs.founderProfile ? [uniqueLabs.founderProfile] : []),
    ...researchDatabases,
  ];
  const orcid = socials.find((social) => social.id === "orcid");
  const completed = education.filter((entry) => entry.status === "Completed");
  const current = education.filter((entry) => entry.status !== "Completed");

  return {
    "@type": "Person",
    "@id": ids.person,
    name: person.name,
    alternateName: alternateNames,
    disambiguatingDescription: disambiguation,
    givenName: person.givenName,
    familyName: person.familyName,
    url: personUrl,
    image: portraitNode(),
    email: `mailto:${person.email}`,
    jobTitle: person.jobTitle,
    description: site.description,
    // Named here so it resolves on pages that do not include the company node.
    worksFor: { "@type": "Organization", "@id": ids.organization, name: uniqueLabs.name },
    hasOccupation: [
      {
        "@type": "Occupation",
        name: person.jobTitle,
        description: `${person.jobTitle} of ${uniqueLabs.name}, a Web3 growth and software company: ${services.map((service) => service.title).join(", ")}.`,
      },
      {
        "@type": "Occupation",
        name: "Chrome Extension Developer",
        description: `Developed all ${extensions.length} of ${uniqueLabs.name}’ Chrome extensions: ${listNames(extensions)}. Personal projects: ${listNames(personalProjects)}.`,
      },
      {
        "@type": "Occupation",
        name: "Researcher",
        occupationalCategory: person.field,
      },
    ],
    alumniOf: [...new Set(completed.map((entry) => entry.institution))].map(university),
    affiliation: [...new Set(current.map((entry) => entry.institution))].map(university),
    memberOf: memberships(),
    knowsLanguage: person.languages,
    address: {
      "@type": "PostalAddress",
      addressLocality: person.location.city,
      addressCountry: person.location.countryCode,
    },
    homeLocation: {
      "@type": "Place",
      name: `${person.location.city}, ${person.location.country}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: person.location.city,
        addressCountry: person.location.countryCode,
      },
    },
    knowsAbout: person.knowsAbout,
    sameAs,
    ...(orcid?.href
      ? {
          identifier: {
            "@type": "PropertyValue",
            propertyID: "ORCID",
            value: orcid.handle,
            url: orcid.href,
          },
        }
      : {}),
  };
}

/** Short reference to the person, for pages that are not about them. */
function personReference() {
  return {
    "@type": "Person",
    "@id": ids.person,
    name: person.name,
    alternateName: alternateNames,
    url: personUrl,
  };
}

/** A team member who is not the site owner, as a short Person. */
function teamMemberNode(member: (typeof leadership)[number]) {
  return member.name === person.name
    ? { "@id": ids.person }
    : { "@type": "Person", name: member.name, jobTitle: member.position, url: member.profile };
}

/**
 * Unique Labs. `full` adds the services catalogue and the leadership team,
 * for the company page; other pages get the identifying facts only.
 */
export function organizationNode({ full = false }: { full?: boolean } = {}) {
  const { headquarters } = companyFacts;
  const alternateName = [
    ...(uniqueLabs.alternateNames ?? []),
    ...(uniqueLabs.formerName ? [uniqueLabs.formerName] : []),
  ];
  // Its other profiles; its own website is the `url`.
  const sameAs = [uniqueLabs.linkedin, uniqueLabs.github].filter((url): url is string =>
    Boolean(url),
  );
  const compact = {
    "@type": "Organization",
    "@id": ids.organization,
    name: uniqueLabs.name,
    url: uniqueLabs.website ?? absolute(pages.uniqueLabs.href),
    ...(sameAs.length ? { sameAs } : {}),
  };
  // Other pages only identify the company; uniquelabs.org describes it.
  if (!full) return compact;
  return {
    ...compact,
    ...(alternateName.length ? { alternateName } : {}),
    ...(uniqueLabs.founded ? { foundingDate: uniqueLabs.founded } : {}),
    description: pages.uniqueLabs.description,
    slogan: uniqueLabs.tagline,
    founder: [teamMemberNode(founder), { "@id": ids.person }],
    address: {
      "@type": "PostalAddress",
      streetAddress: headquarters.street,
      addressLocality: headquarters.city,
      postalCode: headquarters.postalCode,
      addressCountry: headquarters.countryCode,
    },
    email: companyFacts.email,
    // The services, plus the two focus areas they do not already name.
    knowsAbout: [...services.map((service) => service.title), "Web3", "AI & experimentation"],
    employee: leadership.map(teamMemberNode),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${uniqueLabs.name} services`,
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          ...(service.href ? { url: service.href } : {}),
          provider: { "@id": ids.organization },
        },
      })),
    },
  };
}

/** Questions and answers shown on a page, as FAQPage (pair with <FaqList>). */
export function faqNode(items: FaqItem[], href: string) {
  const url = absolute(href);
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    isPartOf: { "@id": `${url}#webpage` },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      ...(item.lang ? { inLanguage: item.lang } : {}),
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: site.url,
    name: person.name,
    alternateName: [person.fullName, site.domain],
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": ids.person },
  };
}

export function articleNodes() {
  return publications
    .filter((publication) => publication.title)
    .map((publication) => ({
      "@type": "ScholarlyArticle",
      "@id": publication.url,
      headline: publication.title,
      url: publication.url,
      sameAs: publication.url,
      ...(publication.preprint
        ? {
            isBasedOn: {
              "@type": "ScholarlyArticle",
              "@id": publication.preprint.url,
              headline: publication.title,
              name: publication.preprint.label,
              url: publication.preprint.url,
              creativeWorkStatus: "Preprint",
              identifier: {
                "@type": "PropertyValue",
                propertyID: "DOI",
                value: publication.preprint.doi,
              },
            },
          }
        : {}),
      identifier: { "@type": "PropertyValue", propertyID: "DOI", value: publication.doi },
      author: publication.authors
        ? publication.authors.map((name) =>
            name.includes(person.name) ? { "@id": ids.person } : { "@type": "Person", name },
          )
        : { "@id": ids.person },
      ...(publication.abstract ? { abstract: publication.abstract } : {}),
      ...(publication.journal
        ? {
            isPartOf: publication.volume
              ? {
                  "@type": "PublicationVolume",
                  volumeNumber: publication.volume,
                  isPartOf: { "@type": "Periodical", name: publication.journal },
                }
              : { "@type": "Periodical", name: publication.journal },
          }
        : {}),
      ...(publication.articleNumber ? { pagination: publication.articleNumber } : {}),
      ...(publication.published ? { datePublished: publication.published.dateTime } : {}),
    }));
}

/** Structured data for the homepage. */
export function buildHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteNode(),
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profile`,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: "en",
        ...dateModified("/"),
        primaryImageOfPage: { "@id": ids.portrait },
        mainEntity: { "@id": ids.person },
        about: { "@id": ids.person },
        isPartOf: { "@id": ids.website },
      },
      personNode(),
      organizationNode(),
      ...articleNodes(),
    ],
  };
}

/**
 * A browser extension, as a SoftwareApplication. Its own website is the
 * canonical page about it; pages here (such as its privacy policy) refer to it.
 */
export function softwareNode(extension: BrowserExtension) {
  return {
    "@type": "SoftwareApplication",
    "@id": `${extension.website}#software`,
    name: extension.name,
    ...(extension.formerName ? { alternateName: [extension.formerName] } : {}),
    description: extension.description,
    url: extension.website,
    image: absolute(extension.icon.src),
    applicationCategory: "BrowserApplication",
    applicationSubCategory: "Chrome extension",
    installUrl: extension.storeUrl,
    sameAs: [extension.storeUrl],
    author: { "@id": ids.person },
    publisher: { "@type": "Organization", "@id": ids.organization, name: uniqueLabs.name },
  };
}

/**
 * One of the Chrome extensions, as a SoftwareApplication made by the person
 * and published by the company, for its page on this site.
 */
export function productNode(item: ProjectItem, detail: ProductDetail | undefined, href: string) {
  const sameAs = [item.page?.href, item.href].filter((url): url is string => Boolean(url));
  return {
    "@type": "SoftwareApplication",
    "@id": `${absolute(href)}#software`,
    name: item.name,
    description: item.description,
    url: item.page?.href ?? absolute(href),
    ...(item.icon ? { image: absolute(item.icon) } : {}),
    applicationCategory: "BrowserApplication",
    applicationSubCategory: "Chrome extension",
    operatingSystem: "Chrome",
    ...(item.href ? { installUrl: item.href } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(detail?.pricing === "FREE"
      ? { offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }
      : {}),
    ...(detail?.features.length
      ? { featureList: detail.features.map((feature) => feature.title) }
      : {}),
    ...(detail?.screenshots?.length
      ? { screenshot: detail.screenshots.map((shot) => absolute(shot.src)) }
      : {}),
    ...(detail?.audience
      ? { audience: { "@type": "Audience", audienceType: detail.audience } }
      : {}),
    author: { "@id": ids.person },
    creator: { "@id": ids.person },
    publisher: { "@type": "Organization", "@id": ids.organization, name: uniqueLabs.name },
  };
}

/**
 * A personal project, as the application and its public source code. Only the
 * person is named as its maker: Unique Labs does not publish these.
 */
export function personalProjectNodes(project: PersonalProject, href: string) {
  const url = absolute(href);
  const softwareId = `${url}#software`;
  const { detail } = project;
  return [
    {
      "@type": "SoftwareApplication",
      "@id": softwareId,
      name: project.name,
      description: project.description,
      url,
      sameAs: [project.href],
      ...(project.icon ? { image: absolute(project.icon) } : {}),
      applicationCategory: project.applicationCategory,
      applicationSubCategory: project.kind,
      operatingSystem: project.operatingSystem,
      featureList: detail.features.map((feature) => feature.title),
      ...(detail.screenshots?.length
        ? { screenshot: detail.screenshots.map((shot) => absolute(shot.src)) }
        : {}),
      ...(detail.audience
        ? { audience: { "@type": "Audience", audienceType: detail.audience } }
        : {}),
      author: { "@id": ids.person },
      creator: { "@id": ids.person },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": `${url}#source`,
      name: `${project.name} source code`,
      url: project.href,
      codeRepository: project.href,
      programmingLanguage: project.languages,
      dateCreated: project.started,
      dateModified: project.updated,
      targetProduct: { "@id": softwareId },
      author: { "@id": ids.person },
    },
  ];
}

/** The works a page lists, in order. Works without an address have a name only. */
export function workListNode(
  items: { name: string; href?: string | null }[],
  { href, name }: { href: string; name: string },
) {
  return {
    "@type": "ItemList",
    "@id": `${absolute(href)}#list`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.href ? { url: isExternalHref(item.href) ? item.href : absolute(item.href) } : {}),
    })),
  };
}

type PageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "ItemPage";

interface PageJsonLdOptions {
  page: PageMeta;
  parents?: PageMeta[];
  type?: PageType;
  /** What the page is about; defaults to the site owner. */
  about?: { "@id": string };
  mainEntity?: { "@id": string };
  /** The page's main image, e.g. a product screenshot. */
  image?: ImageAsset;
  /** Or a reference to an image node already in the graph, e.g. the portrait. */
  imageRef?: string;
  /** Extra nodes, e.g. the full person or company description. */
  nodes?: object[];
}

/** Structured data for a standalone page, including its breadcrumb. */
export function buildPageJsonLd({
  page,
  parents = [],
  type = "WebPage",
  about: subject = { "@id": ids.person },
  mainEntity,
  image,
  imageRef,
  nodes = [],
}: PageJsonLdOptions) {
  const url = absolute(page.href);
  const breadcrumbId = `${url}#breadcrumb`;
  const includesPerson = nodes.some((node) => (node as { "@id"?: string })["@id"] === ids.person);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name: page.seoTitle ?? `${pageTitle(page)} | ${person.name}`,
        description: page.seoDescription ?? page.description,
        inLanguage: "en",
        ...dateModified(page.href),
        isPartOf: { "@id": ids.website },
        about: subject,
        ...(mainEntity ? { mainEntity } : {}),
        ...(image
          ? {
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: absolute(image.src),
                caption: image.alt,
                width: image.width,
                height: image.height,
              },
            }
          : imageRef
            ? { primaryImageOfPage: { "@id": imageRef } }
            : {}),
        breadcrumb: { "@id": breadcrumbId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: breadcrumbTrail(page, parents).map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
          item: absolute(item.href),
        })),
      },
      { "@type": "WebSite", "@id": ids.website, url: site.url, name: person.name },
      ...(includesPerson ? [] : [personReference()]),
      ...nodes,
    ],
  };
}

/** Serialise for a <script type="application/ld+json"> tag, escaping `<`. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
