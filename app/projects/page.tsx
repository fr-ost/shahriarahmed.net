import type { Metadata } from "next";
import { KeepExploring } from "@/components/sections/explore";
import { ArchivedProjects, ProjectsGrid } from "@/components/sections/projects-grid";
import { JsonLd } from "@/components/seo/json-ld";
import { BlockHeading } from "@/components/ui/block-heading";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { archivedProjects, pages, projectCategories, projects } from "@/data/portfolio";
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
        <ButtonLink href={pages.works.href} variant="secondary" icon="arrow-right" className="mt-8">
          All works in one list
        </ButtonLink>
      </PageHeader>
      <div className="container-page pb-24 sm:pb-28">
        <ProjectsGrid projects={projects} categories={projectCategories} />
      </div>
      <section
        id="archived"
        aria-labelledby="archived-title"
        className="border-t border-line py-16 sm:py-20"
      >
        <div className="container-page">
          <BlockHeading
            id="archived-title"
            eyebrow="Archived"
            title="Archived projects (discontinued)"
            description="Projects that are no longer running, kept here for reference."
          />
          <ArchivedProjects projects={archivedProjects} />
        </div>
      </section>
      <KeepExploring current={page.href} />
    </>
  );
}
