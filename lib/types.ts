/**
 * Content types for the portfolio.
 *
 * Convention: a value of `null` (or an empty array) means "not provided yet".
 * The UI leaves it out rather than inventing content, so you can fill it in
 * later from `data/portfolio.ts`.
 */

export type IconKey =
  | "microscope"
  | "flask"
  | "building"
  | "paper"
  | "pin"
  | "chart"
  | "automation"
  | "bot"
  | "code"
  | "briefcase"
  | "award"
  | "blocks"
  | "puzzle"
  | "handshake"
  | "megaphone"
  | "workflow"
  | "sparkles"
  | "rocket"
  | "compass"
  | "globe"
  | "users";

export interface Link {
  label: string;
  href: string;
}

export type SocialId =
  | "scholar"
  | "orcid"
  | "github"
  | "linkedin"
  | "x"
  | "email"
  | "facebook"
  | "instagram"
  | "telegram"
  | "whatsapp"
  | "researchgate"
  | "bdresnet"
  | "academia";

/** Groups used to organise the links in the Contact section. */
export type SocialGroup = "research" | "professional" | "social";

export interface SocialLink {
  id: SocialId;
  label: string;
  /** Display handle, derived from the profile URL (or the username as supplied). */
  handle: string;
  /**
   * Profile URL. `null` when there is no public link, e.g. a WhatsApp
   * username: the handle is then shown with a copy button instead.
   */
  href: string | null;
  group: SocialGroup;
  /** Also shown in the compact icon rows in the hero and footer. */
  featured?: boolean;
}

export interface NavItem {
  label: string;
  /** A page ("/projects") or a homepage section ("/#about"). */
  href: string;
}

/** A standalone page: used for its header, metadata and links to it. */
export interface PageMeta {
  href: string;
  eyebrow: string;
  title: string;
  /** Optional part of the title rendered in the accent colour. */
  titleAccent?: string;
  description: string;
  /** Title in search results, when it should differ from the page heading. */
  seoTitle?: string;
  /** Description in search results (about 160 characters), if not `description`. */
  seoDescription?: string;
  /** Short name for links and breadcrumbs, e.g. "Web3 Experience". */
  label: string;
  /** One line shown on the cards that link to the page. */
  summary?: string;
  icon?: IconKey;
  /**
   * When the page's content last changed, YYYY-MM-DD (see lib/lastmod.ts).
   * Change it whenever the page changes; never use the build time.
   */
  updatedAt?: string;
}

export interface SectionMeta {
  /** Anchor id used in the URL, e.g. `#research`. */
  id: string;
  /** Small running number shown above the heading, e.g. "02". */
  index: string;
  eyebrow: string;
  title: string;
  /** Optional part of the title rendered in the accent colour. */
  titleAccent?: string;
  description?: string;
}

export interface LabeledValue {
  label: string;
  value: string;
}

/** Placeholder shown while current research is confidential. */
export interface CurrentResearch {
  label: string;
  context: string;
  title: string;
  description: string;
  /** Broad, public research areas only. */
  areas: string[];
}

export interface Publication {
  id: string;
  /** Publication status, e.g. "Published". */
  status: string;
  /** Bare DOI, e.g. "10.1016/j.molstruc.2026.146299". */
  doi: string;
  /** Authoritative link — use the https://doi.org/ URL. */
  url: string;
  title: string | null;
  authors: string[] | null;
  journal: string | null;
  /** Journal volume and article number, e.g. "1368" and "146299". */
  volume?: string;
  articleNumber?: string;
  /** Publication date, e.g. { label: "17 April 2026", dateTime: "2026-04-17" }. */
  published: { label: string; dateTime: string } | null;
  abstract: string | null;
  /** An earlier public version of the paper, e.g. on SSRN. */
  preprint?: { label: string; doi: string; url: string };
  /** Conference or event where the work was presented, if any. */
  presentedAt: string | null;
  /** A page on this site that explains the paper in plain language. */
  explainer?: Link;
}

export interface Achievement {
  id: string;
  /** Short rank shown large, e.g. "1st". */
  rank: string;
  placement: string;
  title: string;
  event: string;
  institution: string;
  date: string;
  dateTime: string;
  description: string | null;
}

export type ProjectCategory = "AI" | "Web" | "Automation" | "Research" | "Tools";

/** One app in a project that groups several, e.g. a single bot or extension. */
export interface ProjectItem {
  name: string;
  description: string;
  href: string | null;
  /** Link text, e.g. "@BCSNWZ_bot" or "Chrome Web Store". */
  linkLabel: string;
  /** The app's own page (on this site or its own website), if it has one. */
  page?: Link;
  /** Icon shown beside the name: a path in /public (the store icon). */
  icon?: string;
  /** One short line, for compact lists (the homepage). */
  tagline?: string;
  /** Shown as a small label beside the name, e.g. "Beta" or "Private". */
  status?: string;
  /** Its page on this site, /projects/<slug>, when it has one. */
  slug?: string;
  /** Description in search results for that page (about 150 characters). */
  seoDescription?: string;
}

/** The longer story of a product, for its page on this site. */
export interface ProductDetail {
  pricing: "FREE" | "FREEMIUM" | "PAID" | "UNSPECIFIED";
  stage: "AVAILABLE" | "BETA" | "COMING_SOON" | "PRIVATE" | "DISCONTINUED";
  /** A one-paragraph answer to "What is <product>?", shown first. */
  whatIs?: string;
  /** Who the product is for. */
  audience?: string;
  /** Markdown: paragraphs, ### headings, lists and **bold**. */
  description: string;
  features: { title: string; description: string }[];
  privacyPolicy?: string;
  support?: string;
  cover?: ImageAsset;
  screenshots?: (ImageAsset & { caption?: string })[];
  /** A line under the screenshots' heading, e.g. that their data is made up. */
  screenshotsNote?: string;
  faqs?: FaqItem[];
  /** When this product's page last changed, YYYY-MM-DD (see lib/lastmod.ts). */
  updatedAt?: string;
}

/**
 * A project of my own, outside the Unique Labs products, with its source code
 * on GitHub (`href`). See data/personal-projects.ts.
 */
export interface PersonalProject extends ProjectItem {
  slug: string;
  /** The public repository on GitHub. */
  href: string;
  /** What it is, e.g. "Telegram bot". */
  kind: string;
  seoTitle: string;
  seoDescription: string;
  tagline: string;
  /** Where it runs, e.g. "Web and Android". */
  platform: string;
  /** What it is built with: languages, frameworks and services. */
  stack: string[];
  /** Programming languages, for structured data. */
  languages: string[];
  /** schema.org values: "FinanceApplication", "Web, Android". */
  applicationCategory: string;
  operatingSystem: string;
  /** First and latest commit on GitHub, YYYY-MM-DD. */
  started: string;
  updated: string;
  /** What its page says, in the same shape as a product's. */
  detail: ProductDetail;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  categories: ProjectCategory[];
  technologies: string[];
  /**
   * e.g. "Live", "In development", "Completed". When `null`, projects with
   * `items` show how many they contain; others show nothing.
   */
  status: string | null;
  /** Key facts shown as a short list, e.g. { label: "Type", value: "Web app" }. */
  details?: LabeledValue[];
  /** Individual apps in this project, each with its own link. */
  items?: ProjectItem[];
  /** Singular noun for `items`, e.g. "bot" (shown as "03 bots"). */
  itemNoun?: string;
  /** Give the card on /projects the full width of the grid. */
  wide?: boolean;
  links: {
    github: string | null;
    demo: string | null;
    /** Public website or live app. */
    website?: string | null;
    /** Optional link within the site, e.g. "/research". */
    internal?: Link | null;
  };
  icon: IconKey;
}

/** A discontinued project: shown small, under "Archived projects". */
export interface ArchivedProject {
  id: string;
  name: string;
  /** What it was, e.g. "Telegram bot". */
  kind: string;
  /** One short sentence. */
  description: string;
  icon: IconKey;
  /** Its public repository, if there is one. */
  sourceCode?: string;
}

export type ExperienceCategory =
  | "Entrepreneurship"
  | "Academic"
  | "Research"
  | "Technology"
  | "Conferences"
  | "Projects";

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  /** The organisation's own website. Leave out when it has none we can link. */
  organizationUrl?: string;
  /** Where the role is based, e.g. "Dhaka, Bangladesh". Leave out when unknown. */
  location?: string;
  categories: ExperienceCategory[];
  /** e.g. "2024 to Present". `null` hides the period. */
  period: string | null;
  /** Shows a "Current" marker. */
  current?: boolean;
  /** One or two short sentences. The CV prints only this. */
  description: string;
  /** More sentences for the experience pages, shown after `description`. */
  details?: string;
  /** Renders as the prominent, highlighted entry. */
  featured?: boolean;
  /** Related pages on this site (or elsewhere), most relevant first. */
  links?: Link[];
}

/** A block of text on the privacy and DMCA pages. */
export interface LegalSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
  links?: Link[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string | null;
  status: string | null;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  icon: IconKey;
  skills: string[];
}

export interface UniqueLabsProduct {
  name: string;
  description: string;
  href: string | null;
}

/** A service or line of work shown under "What we build". */
export interface UniqueLabsService {
  title: string;
  description: string;
  icon: IconKey;
  /** The service's page on the company website. */
  href?: string;
  /** One of the company's four core services (shown on the home page). */
  core?: boolean;
}

/** A person on the company's leadership team. */
export interface TeamMember {
  name: string;
  position: string;
  /** Their profile page on the company website. */
  profile: string;
}

/** An event on the company's timeline (www.uniquelabs.org/journey). */
export interface Milestone {
  /** "2019", "2025-05" or "2025-05-14". */
  date: string;
  title: string;
  description: string;
}

/** A partner, by the role the company took in its campaigns. */
export interface Partner {
  name: string;
  role: string;
}

/** A question and its answer, shown as text and marked up as FAQPage. */
export interface FaqItem {
  question: string;
  answer: string;
  /** Set when the question is not in English, e.g. "bn". */
  lang?: string;
}

export interface UniqueLabsInfo {
  name: string;
  /** Year founded, e.g. "2019". */
  founded?: string;
  /** Earlier name, if any. */
  formerName?: string;
  /** The founder's profile page on the company website. */
  founderProfile?: string;
  tagline: string;
  founderRole: string;
  founderName: string;
  description: string;
  mission: string | null;
  /** Services and lines of work. */
  whatWeBuild: UniqueLabsService[];
  products: UniqueLabsProduct[];
  focusAreas: string[];
  website: string | null;
  github: string | null;
  /** Falls back to the personal email when `null`. */
  contactEmail: string | null;
  /** The company's LinkedIn page. */
  linkedin?: string | null;
  /** Other names the company is known by, e.g. "UniqueLabs". */
  alternateNames?: string[];
}

/* ── Browser extensions ────────────────────────────────────────────────── */

/** An image in /public, with its intrinsic size. */
export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductPermission {
  name: string;
  reason: string;
}

/** A Chrome extension with its own website, e.g. UnfollowX Pro. */
export interface BrowserExtension {
  name: string;
  /** Name it was published under before, if it was renamed. */
  formerName?: string;
  /** One sentence, as in the store listing. */
  description: string;
  website: string;
  storeUrl: string;
  /** Square icon (also used for structured data). */
  icon: ImageAsset;
}

/** Running text for a page section, with an optional list of terms. */
export interface ProseCopy {
  eyebrow: string;
  title: string;
  /** Paragraphs; the Markdown subset of components/ui/markdown.tsx. */
  paragraphs: string[];
  termsTitle?: string;
  terms?: { term: string; definition: string }[];
}
