import { ButtonLink, TextLink } from "@/components/ui/button";
import { Columns } from "@/components/ui/columns";
import { Facts } from "@/components/ui/facts";
import { Section } from "@/components/ui/section";
import { Pdpmp } from "@/components/visuals/pdpmp";
import { WorkRows } from "@/components/sections/work-rows";
import { personalProjects, personalProjectsInWords } from "@/data/personal-projects";
import {
  about,
  currentResearch,
  education,
  pages,
  person,
  projects,
  publications,
  sections,
} from "@/data/portfolio";
import { formatPostDate, sortedPosts } from "@/data/posts";

/** A short statement and key facts, linking to the About page. */
export function HomeAbout() {
  const [statement] = about.paragraphs;
  const [degree] = education;

  return (
    <Section {...sections.about} split>
      <p className="statement">{statement}</p>
      <Facts
        className="mt-10"
        cols={2}
        items={[
          { label: "Field", value: person.field },
          { label: `${degree.degree} student`, value: degree.institution },
          { label: person.jobTitle, value: person.company },
          { label: "Based in", value: `${person.location.city}, ${person.location.country}` },
        ]}
      />
      <p className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
        <TextLink href={pages.about.href}>More about {person.name}</TextLink>
        <TextLink href={pages.experience.href}>Experience and education</TextLink>
      </p>
    </Section>
  );
}

/** The latest paper, with the compound it is about. */
export function HomeResearch() {
  const [paper] = publications;

  return (
    <Section {...sections.publications} tone="soft">
      <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
        <figure className="lg:col-span-7">
          <Pdpmp />
          <figcaption className="small mt-5 max-w-lg text-faint">
            PDPMP, the azo-hydrazone compound in the paper: made in the lab, then studied with light
            and with computer models.
          </figcaption>
        </figure>
        <article aria-labelledby={`${paper.id}-title`} className="lg:col-span-5">
          <h3
            id={`${paper.id}-title`}
            className="text-2xl font-semibold leading-snug tracking-[-0.015em]"
          >
            {paper.title}
          </h3>
          <p className="mt-4 font-semibold">
            {paper.journal},{" "}
            <time dateTime={paper.published?.dateTime}>{paper.published?.label}</time>
          </p>
          <p className="mt-3 text-muted">{pages.researchPaper.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={pages.researchPaper.href}>Read the explainer</ButtonLink>
            <ButtonLink href={paper.url} variant="line">
              View publication
            </ButtonLink>
          </div>
        </article>
      </div>
      <p className="mt-12 border-t border-line pt-6 text-muted">
        <strong>{currentResearch.label}:</strong> {currentResearch.description}{" "}
        <TextLink href={pages.research.href}>All research</TextLink>
      </p>
    </Section>
  );
}

const bots = projects.find((project) => project.id === "telegram-bots")?.items ?? [];

/** Personal projects and the Telegram bot, and the way to every work. */
export function HomeTools() {
  return (
    <Section
      {...sections.work}
      split
      intro={`Personal projects, outside ${person.company}. The source code of the first ${personalProjectsInWords} is on GitHub.`}
    >
      <WorkRows
        items={[
          ...personalProjects.map((project) => ({
            name: project.name,
            href: `/projects/${project.slug}`,
            icon: project.icon,
            text: project.tagline,
            kind: project.kind,
          })),
          ...bots.map((bot) => ({
            name: bot.name,
            href: bot.slug ? `/projects/${bot.slug}` : (bot.href ?? pages.projects.href),
            icon: bot.icon,
            text: "Current affairs in Bangla, three MCQs and a PDF, every day at 8 AM.",
            kind: "Telegram bot",
          })),
        ]}
      />
      <p className="mt-6">
        <TextLink href={pages.works.href}>Everything I have published or built</TextLink>
      </p>
    </Section>
  );
}

/** The newest articles; hidden while the blog is empty. */
export function HomeWriting() {
  if (!sortedPosts.length) return null;

  return (
    <Section {...sections.writing} tone="soft">
      <Columns
        items={sortedPosts.slice(0, 3).map((post) => ({
          title: post.title,
          href: `/blog/${post.slug}`,
          note: <time dateTime={post.published}>{formatPostDate(post.published)}</time>,
          text: post.description,
        }))}
      />
      <p className="mt-10">
        <TextLink href={pages.blog.href}>All articles</TextLink>
      </p>
    </Section>
  );
}
