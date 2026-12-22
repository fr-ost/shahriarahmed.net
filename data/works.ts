/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  /works: every published work in one list.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Built from the other data files, so a new product, paper or project shows
 *  up here by itself. Only `websites` is written here: the sites whose source
 *  code is on my GitHub.
 */

import type { IconKey, Link, ProjectItem } from "@/lib/types";
import { isExternalHref } from "@/lib/utils";
import { personalProjects } from "./personal-projects";
import { archivedProjects, experience, pages, projects, publications } from "./portfolio";
import { extensions, extensionsInWords } from "./products";

export interface Work {
  id: string;
  name: string;
  /** What it is, e.g. "Chrome extension". */
  kind: string;
  /** When, only where a public record says so. */
  when?: string;
  description: string;
  /** Its page on this site, or its own address. Works that are gone have none. */
  href?: string;
  /** e.g. "Beta" or "Discontinued". */
  status?: string;
  /** Other places to see it: a store listing, a DOI, the source code. */
  links: Link[];
  /** An image in /public, or an icon from components/icons. */
  image?: string;
  icon: IconKey;
}

export interface WorkGroup {
  id: string;
  title: string;
  description: string;
  works: Work[];
}

const sourceLink = (href: string): Link => ({ label: "Source code", href });

const researchWorks: Work[] = [
  ...publications.map(
    (publication): Work => ({
      id: publication.id,
      name: publication.title ?? publication.doi,
      kind: "Journal paper",
      when: publication.published?.label,
      description: `Co-author. ${[
        publication.journal,
        publication.volume ? `volume ${publication.volume}` : null,
        publication.articleNumber ? `article ${publication.articleNumber}` : null,
      ]
        .filter(Boolean)
        .join(", ")}.`,
      href: publication.explainer?.href ?? pages.research.href,
      links: [
        { label: `DOI ${publication.doi}`, href: publication.url },
        ...(publication.preprint
          ? [{ label: publication.preprint.label, href: publication.preprint.url }]
          : []),
      ],
      icon: "paper",
    }),
  ),
  ...experience
    .filter((entry) => entry.categories.includes("Conferences"))
    .map(
      (entry): Work => ({
        id: entry.id,
        name: `Conference presentation, ${entry.organization}`,
        kind: "Conference",
        description: entry.description,
        href: pages.research.href,
        links: [],
        icon: "microscope",
      }),
    ),
];

const extensionWorks: Work[] = extensions.map((item) => ({
  id: item.slug ?? item.name,
  name: item.name,
  kind: "Chrome extension",
  description: item.tagline ?? item.description,
  href: item.slug ? `/projects/${item.slug}` : (item.page?.href ?? item.href ?? undefined),
  status: item.status,
  links: [
    ...(item.page ? [{ label: "Website", href: item.page.href }] : []),
    ...(item.href ? [{ label: "Chrome Web Store", href: item.href }] : []),
  ],
  image: item.icon,
  icon: "puzzle",
}));

const personalWorks: Work[] = personalProjects.map((project) => ({
  id: project.slug,
  name: project.name,
  kind: project.kind,
  when: project.started.slice(0, 4),
  description: project.tagline,
  href: `/projects/${project.slug}`,
  links: [sourceLink(project.href)],
  image: project.icon,
  icon: "code",
}));

const botItems: ProjectItem[] =
  projects.find((project) => project.id === "telegram-bots")?.items ?? [];
const botWorks: Work[] = botItems.map((item) => ({
  id: item.slug ?? item.name,
  name: item.name,
  kind: "Telegram bot",
  description: item.description,
  href: item.slug ? `/projects/${item.slug}` : (item.href ?? undefined),
  links: [
    ...(item.href ? [{ label: item.linkLabel, href: item.href }] : []),
    ...(item.page && isExternalHref(item.page.href) ? [sourceLink(item.page.href)] : []),
  ],
  image: item.icon,
  icon: "bot",
}));

/** Websites I work on, whose source code is on my GitHub. */
export const websites: Work[] = [
  {
    id: "shahriarahmed-net",
    name: "shahriarahmed.net",
    kind: "Website",
    description: "This website: static pages with no cookies and no trackers.",
    href: "/",
    links: [sourceLink("https://github.com/fr-ost/shahriarahmed.net")],
    icon: "globe",
  },
  {
    id: "uniquelabs-org",
    name: "uniquelabs.org",
    kind: "Website",
    description:
      "The website of Unique Labs: services, products, partners and the company’s story.",
    href: "https://www.uniquelabs.org/",
    links: [sourceLink("https://github.com/fr-ost/www.uniquelabs.org")],
    icon: "globe",
  },
  {
    id: "unfollowx-com",
    name: "unfollowx.com",
    kind: "Website",
    description:
      "The website of UnfollowX Pro, with guides, a blog and pages in several languages.",
    href: "https://www.unfollowx.com/",
    links: [sourceLink("https://github.com/fr-ost/unfollowx.com")],
    icon: "globe",
  },
  {
    id: "growxapp-org",
    name: "growxapp.org",
    kind: "Website",
    description: "The website of GrowX, with accounts, a free trial and a checkout.",
    href: "https://www.growxapp.org/",
    links: [sourceLink("https://github.com/fr-ost/growxapp.org")],
    icon: "globe",
  },
];

const archivedWorks: Work[] = archivedProjects.map((project) => ({
  id: project.id,
  name: project.name,
  kind: project.kind,
  description: project.description,
  status: "Discontinued",
  links: project.sourceCode ? [sourceLink(project.sourceCode)] : [],
  icon: project.icon,
}));

export const workGroups: WorkGroup[] = [
  {
    id: "research",
    title: "Research",
    description: "Published and presented work in biochemistry and molecular biology.",
    works: researchWorks,
  },
  {
    id: "extensions",
    title: "Chrome extensions",
    description: `All ${extensionsInWords} Unique Labs extensions. I developed them, and Unique Labs publishes them.`,
    works: extensionWorks,
  },
  {
    id: "personal",
    title: "Personal projects",
    description: "Tools I built outside Unique Labs, with the source code on GitHub.",
    works: personalWorks,
  },
  {
    id: "bots",
    title: "Telegram bot",
    description: "Running every day.",
    works: botWorks,
  },
  {
    id: "websites",
    title: "Websites",
    description: "Sites I work on, with the source code on my GitHub.",
    works: websites,
  },
  {
    id: "archived",
    title: "Archived",
    description: "No longer running, kept here for reference.",
    works: archivedWorks,
  },
].filter((group) => group.works.length > 0);

/** Every work, in the order of the page. */
export const works: Work[] = workGroups.flatMap((group) => group.works);
