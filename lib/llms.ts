import { bcsBot, bcsBotContents, bcsBotFaqs, bcsBotMethod, bcsBotPrivacy } from "@/data/bcs-bot";
import { personalProjects } from "@/data/personal-projects";
import {
  about,
  archivedProjects,
  developerFaq,
  disambiguation,
  education,
  experience,
  makerFaq,
  pages,
  person,
  publications,
  researchFaq,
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
import { websites } from "@/data/works";
import { absolute, alternateNames } from "@/lib/json-ld";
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
    `- Also known as: ${alternateNames.join(", ")}`,
    `- Based in: ${person.location.city}, ${person.location.country}`,
    `- Role: ${person.jobTitle} of ${uniqueLabs.name} (co-founded ${uniqueLabs.founded}${uniqueLabs.formerName ? `, first as ${uniqueLabs.formerName}` : ""}): ${absolute(pages.uniqueLabs.href)}`,
    `- Developer of: all ${extensions.length} ${uniqueLabs.name} Chrome extensions (${listNames(extensions)}): ${absolute(pages.projects.href)}`,
    `- Personal projects: ${listNames(personalProjects)}, and the Telegram bot ${bcsBot.name} (${bcsBot.username})`,
    `- Every work in one list: ${absolute(pages.works.href)}`,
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
        `- Publication: ${publication.title ?? publication.doi}${publication.journal ? `, ${publication.journal}` : ""}${publication.published ? ` (${publication.published.label})` : ""}. DOI ${publication.doi}${publication.preprint ? `. ${publication.preprint.label}: DOI ${publication.preprint.doi}` : ""}`,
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
    "## Personal projects",
    "",
    `Built by ${person.name} outside ${uniqueLabs.name}. The source code of each is on GitHub.`,
    "",
    ...personalProjects.map(
      (project) =>
        `- ${project.name} (${project.kind}): ${project.tagline} (on this site: ${absolute(`/projects/${project.slug}`)}${updatedNote(`/projects/${project.slug}`)}; source code: ${project.href})`,
    ),
    "",
    "## Telegram bot and archived projects",
    "",
    `- ${bcsBot.name} (${bcsBot.username}): ${pages.bcsBot.description} (on this site: ${absolute(pages.bcsBot.href)}${updatedNote(pages.bcsBot.href)}; Telegram: ${bcsBot.url})`,
    ...archivedProjects.map(
      (project) => `- ${project.name} (${project.kind}, discontinued): ${project.description}`,
    ),
    "",
    "## Websites",
    "",
    ...websites.map(
      (website) =>
        `- ${website.name}: ${website.description} (${website.href === "/" ? site.url : website.href})`,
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
        publication.preprint ? `${publication.preprint.label}: ${publication.preprint.url}` : null,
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
        publication.preprint
          ? `${publication.preprint.label}: ${publication.preprint.doi} (${publication.preprint.url}).`
          : null,
      ]
        .filter(Boolean)
        .join(" "),
      "",
      ...(publication.abstract ? [publication.abstract, ""] : []),
      ...(publication.explainer
        ? [`Plain-language explainer: ${absolute(publication.explainer.href)}`, ""]
        : []),
    ]),
    "### Questions about the research",
    "",
    ...researchFaq.flatMap((faq) => [`Q: ${faq.question}`, `A: ${faq.answer}`, ""]),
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
    "## Personal projects",
    "",
    `Built by ${person.name} outside ${uniqueLabs.name}. The source code of each is on GitHub.`,
    "",
    ...personalProjects.flatMap((project) => {
      const { detail } = project;
      const href = `/projects/${project.slug}`;
      return [
        `### ${project.name} (${project.kind})`,
        "",
        `Developer: ${person.name}. Runs on: ${project.platform}. Built with: ${project.stack.join(", ")}.`,
        "",
        `Page: ${absolute(href)}${updatedNote(href)} · Source code: ${project.href}`,
        "",
        detail.whatIs,
        "",
        ...(detail.audience ? [`Who it is for: ${detail.audience}.`, ""] : []),
        absoluteLinks(detail.description),
        "",
        "Features:",
        ...detail.features.map((feature) => `- ${feature.title}: ${feature.description}`),
        "",
        ...[makerFaq(project), ...(detail.faqs ?? [])].flatMap((faq) => [
          `Q: ${faq.question}`,
          `A: ${faq.answer}`,
          "",
        ]),
      ];
    }),
    `## ${bcsBot.name}, a Telegram bot`,
    "",
    source(pages.bcsBot.href),
    "",
    `Telegram: ${bcsBot.username} (${bcsBot.url}). Developer: ${person.name}.`,
    "",
    ...bcsBotContents.map((item) => `- ${item.title} ${item.text}`),
    "",
    ...bcsBotMethod.flatMap((paragraph) => [paragraph, ""]),
    `Privacy: ${bcsBotPrivacy}`,
    "",
    ...bcsBotFaqs.flatMap((faq) => [`Q: ${faq.question}`, `A: ${faq.answer}`, ""]),
    "## Profiles",
    "",
    ...profileLines(),
    "",
  ];
  return lines.join("\n");
}
