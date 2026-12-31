import type { Metadata } from "next";
import { ArchivedProjects, ProjectGroup } from "@/components/sections/project-groups";
import { JsonLd } from "@/components/seo/json-ld";
import { LastUpdated } from "@/components/ui/last-updated";
import { JumpLinks } from "@/components/ui/link-list";
import { NextPage } from "@/components/ui/next-page";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { archivedProjects, pages, projects } from "@/data/portfolio";
import { buildPageJsonLd, workListNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

const page = pages.projects;

export const metadata: Metadata = pageMetadata(page);

export default function ProjectsPage() {
  const list = workListNode(
    projects.flatMap((project) =>
      (project.items ?? []).map((item) => ({
        name: item.name,
        href: item.slug ? `/projects/${item.slug}` : item.href,
      })),
    ),
    { href: page.href, name: page.seoTitle },
  );

  return (
    <>
      <JsonLd
        data={buildPageJsonLd({
          page,
          type: "CollectionPage",
          mainEntity: { "@id": list["@id"] },
          nodes: [list],
        })}
      />
      <PageHeader page={page}>
        <JumpLinks
          className="mt-8"
          items={[
            ...projects.map((project) => ({
              id: project.id,
              label: project.name,
              count: project.items?.length,
            })),
            { id: "archived", label: "Archived", count: archivedProjects.length },
          ]}
        />
      </PageHeader>
      {projects.map((project, index) => (
        <ProjectGroup key={project.id} project={project} tone={index % 2 ? "soft" : undefined} />
      ))}
      <Section
        id="archived"
        title="Archived projects (discontinued)"
        intro="Projects that are no longer running, kept here for reference."
      >
        <ArchivedProjects projects={archivedProjects} />
        <LastUpdated href={page.href} className="mt-12" />
      </Section>
      <NextPage page={pages.works} />
    </>
  );
}
