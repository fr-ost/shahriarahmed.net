import { TextLink } from "@/components/ui/button";
import { Columns } from "@/components/ui/columns";
import { Facts } from "@/components/ui/facts";
import { LinkRow } from "@/components/ui/link-list";
import { AppIcon } from "@/components/ui/picture";
import { Section } from "@/components/ui/section";
import { SmartLink } from "@/components/ui/smart-link";
import type { ArchivedProject, Link, Project } from "@/lib/types";
import { prettyUrl } from "@/lib/utils";
import { onShelf, ProductShelf } from "./product-shelf";

/** How many covers each row holds, by how many there are. */
const rowsFor: Record<number, (1 | 2 | 3 | 4)[]> = { 1: [1], 2: [2], 3: [3], 4: [2, 2], 5: [2, 3] };

function groupLinks({ website, github, demo, internal }: Project["links"]): Link[] {
  return [
    ...(website ? [{ label: prettyUrl(website), href: website }] : []),
    ...(github ? [{ label: "GitHub profile", href: github }] : []),
    ...(demo ? [{ label: "Live demo", href: demo }] : []),
    ...(internal ? [internal] : []),
  ];
}

/** A group of projects: products with covers, or one bot with its facts. */
export function ProjectGroup({ project, tone }: { project: Project; tone?: "soft" | "ink" }) {
  const items = project.items ?? [];
  const intro = (
    <>
      {project.description}
      {project.technologies.length ? (
        <span className="small mt-3 block text-faint">{project.technologies.join(", ")}</span>
      ) : null}
    </>
  );

  if (project.details?.length) {
    return (
      <Section id={project.id} title={project.name} intro={intro} tone={tone} split>
        {items.map((item) => (
          <div key={item.name} className="flex flex-wrap items-start gap-5">
            {item.icon ? <AppIcon src={item.icon} size={72} /> : null}
            <div className="min-w-0 flex-1 basis-72">
              <h3 className="text-2xl font-semibold leading-tight">
                {item.slug ? (
                  <SmartLink href={`/projects/${item.slug}`} className="link-quiet">
                    {item.name}
                  </SmartLink>
                ) : (
                  item.name
                )}
              </h3>
              <p className="mt-2 text-muted">{item.description}</p>
              <LinkRow
                className="mt-4"
                links={[
                  ...(item.slug
                    ? [{ label: "How the bot works", href: `/projects/${item.slug}` }]
                    : []),
                  ...(item.href ? [{ label: item.linkLabel, href: item.href }] : []),
                ]}
              />
            </div>
          </div>
        ))}
        <Facts className="mt-10" items={project.details} />
      </Section>
    );
  }

  return (
    <Section id={project.id} title={project.name} intro={intro} tone={tone}>
      <ProductShelf
        stacked
        items={items.map((item) => onShelf(item, true))}
        rows={rowsFor[items.length] ?? [3, 3, 3, 3]}
      />
      <LinkRow links={groupLinks(project.links)} className="mt-12" />
    </Section>
  );
}

/** Projects that are no longer running, linked to their code if it is public. */
export function ArchivedProjects({ projects }: { projects: ArchivedProject[] }) {
  return (
    <Columns
      cols={4}
      items={projects.map((project) => ({
        title: project.name,
        text: (
          <>
            {project.kind}, discontinued. {project.description}
            {project.sourceCode ? (
              <>
                {" "}
                <TextLink href={project.sourceCode}>
                  Source code<span className="sr-only">: {project.name}</span>
                </TextLink>
              </>
            ) : null}
          </>
        ),
      }))}
    />
  );
}
