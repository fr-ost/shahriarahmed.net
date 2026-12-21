import {
  about,
  archivedProjects,
  developerFaq,
  disambiguation,
  education,
  experience,
  pages,
  person,
  projects,
  publications,
  researchIntro,
  site,
  socials,
  uniqueLabs,
  uniqueLabsStory,
  web3Intro,
} from "@/data/portfolio";
import { sortedPosts } from "@/data/posts";
import { productDetails } from "@/data/product-details";
import { extensions, listNames } from "@/data/products";
import { unfollowX } from "@/data/unfollowx";
import {
  companyFacts,
  journey,
  leadership,
  partnerStats,
  services,
  tier1Partners,
  uniqueLabsFaq,
  uniqueLabsInBrief,
} from "@/data/unique-labs";
import { absolute } from "@/lib/json-ld";
import { formatUpdated, pageUpdatedAt, siteUpdatedAt } from "@/lib/lastmod";
import { contentPages } from "@/lib/pages";
import type { FaqItem, ProjectItem } from "@/lib/types";

/**
 * Plain-text summaries of the site for AI assistants (llmstxt.org), built
 * from the same data as the pages: /llms.txt is the short index, and
 * /llms-full.txt has the full text of the main pages. Both are generated
 * at build time, so they never drift from what the site says.
 */

/** Inline Markdown links point at this site: make relative ones absolute. */
const absoluteLinks = (text: string) =>
  text.replace(/\]\((\/[^)]*)\)/g, (_, href: string) => `](${absolute(href)})`);

const onSite = (item: ProjectItem) => (item.slug ? absolute(`/projects/${item.slug}`) : null);

const profileLines = () => [
  ...socials
    .filter((social) => social.href && social.id !== "email")
    .map((social) => `- ${social.label}: ${social.href}`),
  `- Email: ${person.email}`,
];

/** " (updated 21 December 2026)" for a page whose data has a date. */
const updatedNote = (href: string) => {
  const date = pageUpdatedAt(href);
  return date ? ` (updated ${formatUpdated(date)})` : "";
};

/** Where a section of llms-full.txt comes from, and when that page changed. */
const source = (href: string) => `Source: ${absolute(href)}${updatedNote(href)}`;

/** Who this is, in one sentence, so a reader can tell the person from others with the name. */
const identity = () => [disambiguation, "", `Last updated: ${formatUpdated(siteUpdatedAt())}.`];

const faqLines = (items: FaqItem[]) =>
  items.flatMap((item) => [`### ${item.question}`, "", item.answer, ""]);

/** Who this is, and how to tell this Shahriar Ahmed from others. */
const keyFacts = () => {
  const current = education.find((entry) => entry.status !== "Completed");
  const completed = education.filter((entry) => entry.status === "Completed");
  return [
    `- Name: ${person.name} (full name ${person.fullName})`,
    `- Also known as: ${[person.fullName, ...(person.nameBn ? [person.nameBn] : [])].join(", ")}`,
    `- Based in: ${person.location.city}, ${person.location.country}`,
    `- Role: ${person.jobTitle} of ${uniqueLabs.name} (co-founded ${uniqueLabs.founded}${uniqueLabs.formerName ? `, first as ${uniqueLabs.formerName}` : ""}): ${absolute(pages.uniqueLabs.href)}`,
    `- Developer of: all ${extensions.length} ${uniqueLabs.name} Chrome extensions (${listNames(extensions)}): ${absolute(pages.projects.href)}`,
    `- Field: ${person.field}, ${person.institution}`,
    ...completed.map(
      (entry) =>
        `- Education: ${entry.degree} in ${entry.field}, ${entry.institution}${entry.period ? ` (${entry.period})` : ""}`,
    ),
    ...(current
      ? [`- Studying: ${current.degree} in ${current.field}, ${current.institution} (ongoing)`]
      : []),
    ...publications.map(
      (publication) =>
        `- Publication: ${publication.title ?? publication.doi}${publication.journal ? `, ${publication.journal}` : ""}${publication.published ? ` (${publication.published.label})` : ""}. DOI ${publication.doi}`,
    ),
    `- Official website: ${site.url}. Other people share the name; look for "Tushar", Rajshahi or Unique Labs.`,
  ];
};

/* ── /llms.txt ──────────────────────────────────────────────────────────── */

export function buildLlmsTxt(): string {
  const lines = [
    `# ${person.name}`,
    "",
    `> ${site.description}`,
    "",
    ...identity(),
    "",
    about.inBrief,
    "",
    `The full text of the main pages, in one file: ${absolute("/llms-full.txt")}`,
    "",
    "## Key facts",
    "",
    ...keyFacts(),
    "",
    "## Pages",
    "",
    `- [Home](${site.url})${updatedNote("/")}: ${site.description}`,
    ...[
      pages.about,
      pages.uniqueLabs,
      ...contentPages,
      pages.researchPaper,
      pages.bcsBot,
      pages.cv,
      pages.now,
      pages.contact,
    ].map(
      (page) =>
        `- [${page.label}](${absolute(page.href)})${updatedNote(page.href)}: ${page.description}`,
    ),
    "",
    `## ${uniqueLabs.name}`,
    "",
    uniqueLabsInBrief,
    "",
    `- Website: ${uniqueLabs.website}`,
    ...(uniqueLabs.linkedin ? [`- LinkedIn: ${uniqueLabs.linkedin}`] : []),
    `- Contact: ${companyFacts.email}`,
    `- Partners: ${partnerStats.total} (${partnerStats.tier1} Tier 1) as of ${partnerStats.updated.label}: ${companyFacts.pages.partnerships}`,
    `- Leadership: ${leadership.map((member) => `${member.name} (${member.position})`).join(", ")}`,
    "",
    "### Services",
    "",
    ...services.map((service) => `- [${service.title}](${service.href}): ${service.description}`),
    "",
    "## Chrome extensions",
    "",
    `All ${extensions.length} were developed by ${person.name} and are published by ${uniqueLabs.name}. Each has a page on this site, its own website and a Chrome Web Store listing.`,
    "",
    ...extensions.map((item) => {
      const links = [
        onSite(item)
          ? `on this site: ${onSite(item)}${updatedNote(`/projects/${item.slug}`)}`
          : null,
        item.page ? `website: ${item.page.href}` : null,
        item.href ? `Chrome Web Store: ${item.href}` : null,
      ].filter(Boolean);
      return `- ${item.name}${item.status ? ` (${item.status})` : ""}: ${item.tagline ?? item.description} (${links.join("; ")})`;
    }),
    "",
    "## Other projects",
    "",
    ...projects
      .filter((project) => !project.items?.some((item) => extensions.includes(item)))
      .flatMap((project) => [
        `- ${project.name}: ${project.description}`,
        ...(project.items ?? []).map((item) => {
          const link = item.page ? absolute(item.page.href) : item.href;
          return `  - ${item.name}${link ? ` (${link})` : ""}: ${item.description}`;
        }),
      ]),
    ...archivedProjects.map(
      (project) => `- ${project.name} (discontinued): ${project.description}`,
    ),
    "",
    "## Publications",
    "",
    ...publications.map((publication) =>
      [
        `- ${publication.title ?? publication.doi}`,
        publication.journal,
        publication.published?.label,
        publication.url,
        publication.explainer ? `explained: ${absolute(publication.explainer.href)}` : null,
      ]
        .filter(Boolean)
        .join("; "),
    ),
    "",
    ...(sortedPosts.length
      ? [
          "## Blog",
          "",
          ...sortedPosts.map(
            (post) => `- [${post.title}](${absolute(`/blog/${post.slug}`)}): ${post.description}`,
          ),
          "",
        ]
      : []),
    "## Profiles",
    "",
    ...profileLines(),
    "",
  ];
  return lines.join("\n");
}

/* ── /llms-full.txt ─────────────────────────────────────────────────────── */

export function buildLlmsFullTxt(): string {
  const lines = [
    `# ${person.name}: full text`,
    "",
    `> ${site.description}`,
    "",
    ...identity(),
    "",
    `The main pages of ${site.url}, as plain text, for AI assistants. The short index is ${absolute("/llms.txt")}.`,
    "",
    "## Key facts",
    "",
    ...keyFacts(),
    "",
    `## About ${person.name}`,
    "",
    source(pages.about.href),
    "",
    about.inBrief,
    "",
    `In ${person.givenName}'s own words:`,
    "",
    ...about.paragraphs.flatMap((paragraph) => [absoluteLinks(paragraph), ""]),
    "## Questions people ask",
    "",
    ...faqLines(about.faq),
    "## Experience",
    "",
    source(pages.experience.href),
    "",
    ...experience.map(
      (entry) =>
        `- ${entry.role}, ${entry.organization}${entry.location ? `, ${entry.location}` : ""}${entry.period ? ` (${entry.period})` : ""}: ${entry.description}${entry.details ? ` ${entry.details}` : ""}`,
    ),
    "",
    "## Education",
    "",
    ...education.map(
      (entry) =>
        `- ${entry.degree} in ${entry.field}, ${entry.institution}, ${entry.location}${entry.period ? ` (${entry.period})` : ""}${entry.status ? `, ${entry.status}` : ""}`,
    ),
    "",
    "## Research",
    "",
    source(pages.research.href),
    "",
    ...researchIntro.paragraphs.flatMap((paragraph) => [absoluteLinks(paragraph), ""]),
    ...publications.flatMap((publication) => [
      `### ${publication.title ?? publication.doi}`,
      "",
      [
        publication.authors ? `Authors: ${publication.authors.join(", ")}.` : null,
        publication.journal
          ? `${publication.journal}${publication.volume ? `, vol. ${publication.volume}` : ""}${publication.articleNumber ? `, ${publication.articleNumber}` : ""}.`
          : null,
        publication.published ? `Published ${publication.published.label}.` : null,
        `DOI: ${publication.doi} (${publication.url}).`,
      ]
        .filter(Boolean)
        .join(" "),
      "",
      ...(publication.abstract ? [publication.abstract, ""] : []),
      ...(publication.explainer
        ? [`Plain-language explainer: ${absolute(publication.explainer.href)}`, ""]
        : []),
    ]),
    `## ${uniqueLabs.name}`,
    "",
    `${source(pages.uniqueLabs.href)} · Company website: ${uniqueLabs.website}`,
    "",
    uniqueLabsInBrief,
    "",
    ...uniqueLabsStory.paragraphs.flatMap((paragraph) => [absoluteLinks(paragraph), ""]),
    `Mission: ${uniqueLabs.mission}`,
    "",
    `Headquarters: ${companyFacts.headquarters.street}, ${companyFacts.headquarters.city} ${companyFacts.headquarters.postalCode}, ${companyFacts.headquarters.country}. Contact: ${companyFacts.email}.`,
    "",
    "### Services",
    "",
    ...services.map((service) => `- ${service.title}: ${service.description} (${service.href})`),
    "",
    "### Journey",
    "",
    ...journey.map(
      (milestone) => `- ${milestone.date}, ${milestone.title}: ${milestone.description}`,
    ),
    "",
    "### Partners",
    "",
    `${partnerStats.total} partners, ${partnerStats.tier1} of them Tier 1, as of ${partnerStats.updated.label}. ${partnerStats.note} Tier 1: ${tier1Partners.map((partner) => `${partner.name} (${partner.role})`).join(", ")}. Full list: ${companyFacts.pages.partnerships}`,
    "",
    "### Leadership",
    "",
    ...leadership.map((member) => `- ${member.name}, ${member.position}: ${member.profile}`),
    "",
    `### Questions about ${uniqueLabs.name}`,
    "",
    ...faqLines(uniqueLabsFaq),
    "## Web3",
    "",
    source(pages.web3.href),
    "",
    ...web3Intro.paragraphs.flatMap((paragraph) => [absoluteLinks(paragraph), ""]),
    "## Chrome extensions",
    "",
    `${person.name} developed all ${extensions.length} of ${uniqueLabs.name}’ Chrome extensions; ${uniqueLabs.name} publishes them.`,
    "",
    ...extensions.flatMap((item) => {
      const detail = item.slug ? productDetails[item.slug] : undefined;
      const faqs = [developerFaq(item.name), ...(detail?.faqs ?? [])];
      return [
        `### ${item.name}${item.status ? ` (${item.status})` : ""}`,
        "",
        `Developer: ${person.name} (${person.jobTitle}, ${uniqueLabs.name}). Publisher: ${uniqueLabs.name}.`,
        "",
        [
          onSite(item) ? `Page: ${onSite(item)}${updatedNote(`/projects/${item.slug}`)}` : null,
          item.page ? `Website: ${item.page.href}` : null,
          item.href ? `Chrome Web Store: ${item.href}` : null,
          detail?.privacyPolicy ? `Privacy policy: ${detail.privacyPolicy}` : null,
        ]
          .filter(Boolean)
          .join(" · "),
        "",
        detail?.whatIs ?? item.description,
        "",
        ...(detail?.audience ? [`Who it is for: ${detail.audience}.`, ""] : []),
        ...(detail ? [detail.description, ""] : []),
        ...(detail?.features.length
          ? [
              "Features:",
              ...detail.features.map((feature) => `- ${feature.title}: ${feature.description}`),
              "",
            ]
          : []),
        ...faqs.flatMap((faq) => [`Q: ${faq.question}`, `A: ${faq.answer}`, ""]),
      ];
    }),
    `${unfollowX.name} was formerly called ${unfollowX.formerName}.`,
    "",
    "## Profiles",
    "",
    ...profileLines(),
    "",
  ];
  return lines.join("\n");
}
