import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { Authors } from "@/components/sections/publications";
import { SmartLink } from "@/components/ui/smart-link";
import {
  cv,
  education,
  experience,
  pages,
  person,
  projects,
  publications,
  site,
  skillGroups,
  socials,
  uniqueLabs,
} from "@/data/portfolio";
import { personalProjects } from "@/data/personal-projects";
import { extensions, listNames } from "@/data/products";
import { partnerStats, services, tier1Partners } from "@/data/unique-labs";
import { getCvLink } from "@/lib/cv";
import { buildPageJsonLd, ids } from "@/lib/json-ld";
import { formatUpdated, pageUpdatedAt } from "@/lib/lastmod";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbTrail } from "@/lib/pages";
import type { ExperienceEntry } from "@/lib/types";
import { prettyUrl } from "@/lib/utils";

/**
 * The CV, built from the same data as the rest of the site, and laid out to
 * print on A4. `npm run cv:pdf` prints this page to /public, which turns on
 * the "Download CV" links.
 */

const page = pages.cv;

export const metadata: Metadata = pageMetadata(page);

const languageNames: Record<string, string> = { en: "English", bn: "Bangla (Bengali)" };

const byId = (id: string) => experience.find((entry) => entry.id === id);
const pick = (...entryIds: string[]) =>
  entryIds.map(byId).filter((entry): entry is ExperienceEntry => Boolean(entry));

const profileLinks = socials.filter(
  (social) => social.href && ["scholar", "orcid", "linkedin", "github", "x"].includes(social.id),
);

const bots = projects.find((project) => project.id === "telegram-bots")?.items ?? [];

function CvSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-11 print:mt-5">
      <h2 className="break-after-avoid border-b border-line pb-2 font-wide text-xl font-[750] leading-none tracking-[-0.02em] print:text-[13pt]">
        {title}
      </h2>
      <div className="mt-5 space-y-6 print:mt-3 print:space-y-3">{children}</div>
    </section>
  );
}

function Entry({
  title,
  where,
  period,
  children,
}: {
  title: ReactNode;
  where?: ReactNode;
  period?: string | null;
  children?: ReactNode;
}) {
  return (
    <div className="break-inside-avoid">
      <div className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline sm:justify-between print:flex-row print:items-baseline print:justify-between">
        <h3 className="font-semibold leading-snug">{title}</h3>
        {period ? <p className="shrink-0 tabular-nums text-faint">{period}</p> : null}
      </div>
      {where ? <p className="text-muted">{where}</p> : null}
      {children ? (
        <div className="mt-1 space-y-1.5 text-muted print:space-y-1">{children}</div>
      ) : null}
    </div>
  );
}

function SkillRow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="grid gap-x-6 sm:grid-cols-[15rem_1fr] print:grid-cols-[13rem_1fr]">
      <dt className="font-semibold">{title}</dt>
      <dd className="text-muted">{children}</dd>
    </div>
  );
}

export default function CvPage() {
  const cvLink = getCvLink();
  const updated = pageUpdatedAt(page.href);
  const paper = publications[0];
  const research = pick("masters-research", "cbcro", "icrast");
  const unique = byId("unique-labs");
  const leadership = pick("asm");

  return (
    <>
      <JsonLd
        data={buildPageJsonLd({
          page,
          // The homepage is the profile page; this one is about the same person.
          mainEntity: { "@id": ids.person },
        })}
      />
      <div id="top" className="on-soft py-8 lg:py-12 print:bg-transparent print:p-0">
        <div className="wrap print:p-0">
          <div className="mx-auto max-w-4xl">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6 print:hidden">
              <div>
                <Breadcrumbs trail={breadcrumbTrail(page)} />
                <p className="mt-3 max-w-md text-muted">{page.description}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                {cvLink.available ? (
                  <a href={cvLink.href} download={cv.fileName} className="btn">
                    Download PDF
                  </a>
                ) : null}
                <ButtonLink href={pages.contact.href} variant="line">
                  Contact
                </ButtonLink>
              </div>
            </div>

            <article className="mt-10 rounded-2xl bg-soft p-6 sm:p-12 lg:p-16 print:mt-0 print:rounded-none print:bg-transparent print:p-0 print:text-[11pt] print:leading-[1.5]">
              <header className="break-inside-avoid">
                <h1 className="display-3 print:text-[27pt]">{person.fullName}</h1>
                <p className="mt-4 text-xl font-semibold leading-snug print:mt-2 print:text-[13pt]">
                  {person.field} researcher, and {person.jobTitle} of {uniqueLabs.name}
                </p>
                <ul className="small mt-5 flex flex-wrap gap-x-6 gap-y-1 text-muted print:mt-2 print:gap-x-4 print:gap-y-0 print:text-[10pt]">
                  <li>
                    {person.location.city}, {person.location.country}
                  </li>
                  <li>
                    <SmartLink href={`mailto:${person.email}`} className="link-quiet">
                      {person.email}
                    </SmartLink>
                  </li>
                  <li>
                    <SmartLink href="/" className="link-quiet">
                      {site.domain}
                    </SmartLink>
                  </li>
                  {profileLinks.map((social) => (
                    <li key={social.id}>
                      <SmartLink href={social.href!} className="link-quiet">
                        {social.id === "scholar"
                          ? "Google Scholar"
                          : `${social.label}: ${social.handle}`}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </header>

              <CvSection title="Profile">
                <p className="text-muted">
                  {person.field} researcher at the {person.institution}, with research rooted in
                  cancer biology and computational methods such as density functional theory (DFT)
                  and molecular docking. Co-founder of {uniqueLabs.name} ({uniqueLabs.founded},
                  formerly {uniqueLabs.formerName}), a Web3 growth and software company in Dhaka
                  that offers KOC and KOL campaigns, consultancy, digital marketing and blockchain
                  development and has worked with {partnerStats.total} partners; developer of all{" "}
                  {extensions.length} of its Chrome extensions.
                </p>
              </CvSection>

              <CvSection title="Education">
                {education.map((entry) => (
                  <Entry
                    key={entry.id}
                    title={`${entry.degree} in ${entry.field}`}
                    where={`${entry.institution}, ${entry.location}`}
                    period={entry.period ?? (entry.status === "Current" ? "In progress" : null)}
                  />
                ))}
              </CvSection>

              {paper ? (
                <CvSection title="Publication">
                  <Entry title={paper.title} period={paper.published?.label}>
                    <p>
                      <Authors authors={paper.authors ?? []} />. <em>{paper.journal}</em>{" "}
                      {paper.volume}, {paper.articleNumber}.{" "}
                      <SmartLink href={paper.url} className="link">
                        doi:{paper.doi}
                      </SmartLink>
                    </p>
                    {paper.presentedAt ? <p>Presented at the {paper.presentedAt}.</p> : null}
                  </Entry>
                </CvSection>
              ) : null}

              <CvSection title="Research">
                {research.map((entry) => (
                  <Entry
                    key={entry.id}
                    title={entry.role}
                    where={[entry.organization, entry.location].filter(Boolean).join(", ")}
                    period={entry.period}
                  >
                    <p>{entry.description}</p>
                  </Entry>
                ))}
              </CvSection>

              {unique ? (
                <CvSection title="Entrepreneurship">
                  <Entry
                    title={`${person.jobTitle}, ${uniqueLabs.name}`}
                    where={uniqueLabs.website ? prettyUrl(uniqueLabs.website) : null}
                    period={unique.period}
                  >
                    <p>{unique.description}</p>
                    <p>Services: {services.map((service) => service.title).join(", ")}.</p>
                    <p>Chrome extensions developed: {listNames(extensions)}.</p>
                    <p>
                      Partners: {partnerStats.total} ({partnerStats.tier1} Tier 1, as of{" "}
                      {partnerStats.updated.label}), including{" "}
                      {tier1Partners
                        .slice(0, 8)
                        .map((partner) => partner.name)
                        .join(", ")}
                      .
                    </p>
                    {bots.length ? (
                      <p>
                        Telegram:{" "}
                        {bots.map((item) => `${item.name} (${item.linkLabel})`).join(", ")}.
                      </p>
                    ) : null}
                    <p>Personal projects: {listNames(personalProjects)}.</p>
                  </Entry>
                </CvSection>
              ) : null}

              {leadership.length ? (
                <CvSection title="Leadership">
                  {leadership.map((entry) => (
                    <Entry
                      key={entry.id}
                      title={entry.role}
                      where={entry.organization}
                      period={entry.period}
                    >
                      <p>{entry.description}</p>
                    </Entry>
                  ))}
                </CvSection>
              ) : null}

              <CvSection title="Skills">
                <dl className="space-y-3 print:space-y-1.5">
                  {skillGroups.map((group) => (
                    <SkillRow key={group.id} title={group.title}>
                      {group.skills.join(", ")}
                    </SkillRow>
                  ))}
                  <SkillRow title="Computational">
                    Density functional theory (DFT, TD-DFT), molecular docking
                  </SkillRow>
                  <SkillRow title="Languages">
                    {person.languages.map((code) => languageNames[code] ?? code).join(", ")}
                  </SkillRow>
                </dl>
              </CvSection>

              <footer className="small mt-12 border-t border-line pt-5 text-faint print:mt-6 print:pt-3 print:text-[9.5pt]">
                Current version: {site.domain}
                {page.href}
                {updated ? (
                  <>
                    . Last updated <time dateTime={updated}>{formatUpdated(updated)}</time>
                  </>
                ) : null}
              </footer>
            </article>
          </div>
        </div>
      </div>
    </>
  );
}
