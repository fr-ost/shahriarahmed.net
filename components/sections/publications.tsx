import { Fragment, type ReactNode } from "react";
import { socialIcons } from "@/components/icons";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Facts } from "@/components/ui/facts";
import { Pdpmp } from "@/components/visuals/pdpmp";
import { person, publications, socials } from "@/data/portfolio";
import type { Publication, SocialLink } from "@/lib/types";

const MISSING = "Publication details coming soon.";

/** A drawing beside the title of a publication, by its id. */
const figures: Record<string, ReactNode> = { "molstruc-2026-146299": <Pdpmp /> };

const superscripts = "⁰¹²³⁴⁵⁶⁷⁸⁹";

/** "10⁻³¹" with real superscripts, which every typeface can show. */
function withPowers(text: string): ReactNode {
  return text
    .split(/([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/)
    .map((part, index) =>
      index % 2 ? (
        <sup key={index}>
          {[...part].map((sign) => (sign === "⁻" ? "−" : superscripts.indexOf(sign))).join("")}
        </sup>
      ) : (
        part
      ),
    );
}

/** Comma-separated author list with the site owner's name emphasised. */
export function Authors({ authors }: { authors: string[] }) {
  return (
    <>
      {authors.map((author, index) => (
        <Fragment key={author}>
          {index > 0 ? ", " : null}
          {author.includes(person.name) ? (
            <strong className="whitespace-nowrap">{author}</strong>
          ) : (
            author
          )}
        </Fragment>
      ))}
    </>
  );
}

function PublicationEntry({ publication }: { publication: Publication }) {
  const { published, preprint } = publication;
  const facts = [
    publication.authors?.length
      ? { label: "Authors", value: <Authors authors={publication.authors} /> }
      : null,
    publication.journal
      ? {
          label: "Journal",
          value: [
            publication.journal,
            publication.volume ? `volume ${publication.volume}` : null,
            publication.articleNumber ? `article ${publication.articleNumber}` : null,
          ]
            .filter(Boolean)
            .join(", "),
        }
      : null,
    published
      ? {
          label: publication.status,
          value: <time dateTime={published.dateTime}>{published.label}</time>,
        }
      : { label: "Status", value: publication.status },
    {
      label: "DOI",
      value: (
        <TextLink href={publication.url} className="break-all">
          {publication.doi}
        </TextLink>
      ),
    },
    preprint
      ? { label: "Preprint", value: <TextLink href={preprint.url}>{preprint.label}</TextLink> }
      : null,
    publication.presentedAt ? { label: "Presented at", value: publication.presentedAt } : null,
  ].filter((fact) => fact !== null);

  const figure = figures[publication.id];

  return (
    <article aria-labelledby={`${publication.id}-title`}>
      <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className={figure ? "lg:col-span-7" : "lg:col-span-9"}>
          <h3
            id={`${publication.id}-title`}
            className="text-[clamp(1.625rem,1.2rem+1.6vw,2.375rem)] font-semibold leading-[1.2] tracking-[-0.02em]"
          >
            {publication.title ?? MISSING}
          </h3>
          <div className="mt-7 flex flex-wrap gap-3">
            {publication.explainer ? (
              <ButtonLink href={publication.explainer.href}>
                {publication.explainer.label}
              </ButtonLink>
            ) : null}
            <ButtonLink href={publication.url} variant="line">
              View publication
            </ButtonLink>
            <CopyButton value={publication.doi} label="Copy DOI" className="min-h-[3.25rem]" />
          </div>
        </div>
        {figure ? <div className="lg:col-span-5">{figure}</div> : null}
      </div>
      <div className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <Facts items={facts} className="self-start lg:col-span-6" />
        {publication.abstract ? (
          <div className="lg:col-span-6">
            <h4 className="title">Abstract</h4>
            <p className="mt-3 text-muted">{withPowers(publication.abstract)}</p>
          </div>
        ) : null}
      </div>
    </article>
  );
}

/** Google Scholar, ORCID and any other research profiles with a link. */
const researchProfiles = socials.filter(
  (social): social is SocialLink & { href: string } =>
    social.group === "research" && social.href !== null,
);

/** Every publication, followed by links to the research profiles. */
export function PublicationList() {
  return (
    <>
      <ol className="space-y-20">
        {publications.map((publication) => (
          <li key={publication.id}>
            <PublicationEntry publication={publication} />
          </li>
        ))}
      </ol>

      {researchProfiles.length > 0 ? (
        <div className="mt-14 border-t border-line pt-6">
          <h3 className="font-semibold">Research profiles</h3>
          <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
            {researchProfiles.map((profile) => {
              const Icon = socialIcons[profile.id];
              return (
                <li key={profile.id}>
                  <TextLink
                    href={profile.href}
                    rel="me noopener noreferrer"
                    className="inline-flex items-center gap-2"
                  >
                    <Icon size={20} />
                    {profile.label}
                  </TextLink>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </>
  );
}
