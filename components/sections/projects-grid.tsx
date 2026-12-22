"use client";

import { ArrowRight, ArrowUpRight, Puzzle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { contentIcons } from "@/components/icons";
import { GitHubIcon } from "@/components/icons/brand-icons";
import { Chip, StatusDot } from "@/components/ui/chip";
import { Reveal } from "@/components/ui/reveal";
import type { ArchivedProject, Project, ProjectCategory } from "@/lib/types";
import { cn, isExternalHref, pad2, prettyUrl } from "@/lib/utils";

type Filter = "All" | ProjectCategory;

interface ProjectsGridProps {
  projects: Project[];
  categories: ProjectCategory[];
}

export function ProjectsGrid({ projects, categories }: ProjectsGridProps) {
  const [filter, setFilter] = useState<Filter>("All");
  // Only offer categories that currently have projects.
  const filters: Filter[] = [
    "All",
    ...categories.filter((category) =>
      projects.some((project) => project.categories.includes(category)),
    ),
  ];
  const visible =
    filter === "All" ? projects : projects.filter((project) => project.categories.includes(filter));
  const halfWidth = visible.filter((project) => !project.wide);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="-mx-1 flex flex-wrap gap-1.5"
        >
          {filters.map((item) => {
            const count =
              item === "All"
                ? projects.length
                : projects.filter((project) => project.categories.includes(item)).length;
            const selected = filter === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(item)}
                className={cn(
                  "inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm transition-[background-color,border-color,color] duration-300 ease-smooth",
                  selected
                    ? "border-fg bg-fg text-bg"
                    : "border-line text-muted hover:border-line-strong hover:text-fg",
                )}
              >
                {item}
                <span
                  className={cn(
                    "text-[0.6875rem] font-medium tabular-nums",
                    selected ? "text-bg/60" : "text-faint",
                  )}
                >
                  {pad2(count)}
                </span>
              </button>
            );
          })}
        </div>
        <p className="eyebrow text-faint" aria-live="polite">
          Showing {pad2(visible.length)} / {pad2(projects.length)}
        </p>
      </div>

      <ul key={filter} className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        {visible.map((project, index) => {
          // With an odd number of half-width cards, their first one spans both columns.
          const wide =
            project.wide || (halfWidth.length % 2 === 1 && project.id === halfWidth[0].id);
          return (
            <Reveal
              as="li"
              key={project.id}
              y={16}
              delay={index * 0.07}
              className={cn("flex", wide && "md:col-span-2")}
            >
              <ProjectCard project={project} wide={wide} />
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}

/** Projects that are no longer running: small boxes, linked to their code if it is public. */
export function ArchivedProjects({ projects }: { projects: ArchivedProject[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {projects.map((project) => {
        const Icon = contentIcons[project.icon];
        return (
          <li
            key={project.id}
            className="flex gap-3.5 rounded-2xl border border-line bg-elevated/60 p-4"
          >
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-line bg-bg text-faint">
              <Icon aria-hidden className="size-4" strokeWidth={1.6} />
            </span>
            <div className="min-w-0">
              <h3 className="text-[0.9375rem] font-semibold leading-snug tracking-tight text-fg">
                {project.name}
              </h3>
              <p className="mt-0.5 text-xs text-faint">{project.kind} · Discontinued</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
              {project.sourceCode ? (
                <a
                  href={project.sourceCode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(itemLinkClass, "mt-2.5")}
                >
                  Source code
                  <ExternalArrow />
                  <span className="sr-only">: {project.name} (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

const linkClass =
  "group/link inline-flex items-center gap-2 text-sm font-medium text-fg hover:text-accent";

const itemLinkClass =
  "tap group/link inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-fg";

function ExternalArrow() {
  return (
    <ArrowUpRight
      aria-hidden
      className="size-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
    />
  );
}

function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  const Icon = contentIcons[project.icon];
  const { github, demo, website, internal } = project.links;
  const hasLinks = Boolean(github || demo || website || internal);
  const details = project.details ?? [];
  const items = project.items ?? [];
  const split = wide && details.length > 0;
  // Icons beside names only when at least one app has one, so the rows line up.
  const hasItemIcons = items.some((item) => item.icon);

  return (
    <article className="spotlight group/card relative flex w-full flex-col rounded-3xl border border-line bg-elevated p-6 shadow-card transition-[border-color,box-shadow,transform] duration-500 ease-smooth hover:-translate-y-1 hover:border-line-strong hover:shadow-float sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-line bg-bg text-fg transition-colors duration-500 group-hover/card:border-accent/30 group-hover/card:bg-accent/[0.07] group-hover/card:text-accent">
          <Icon aria-hidden className="size-5" strokeWidth={1.6} />
        </span>
        {project.status ? (
          <span className="inline-flex items-center gap-2 text-sm text-muted">
            <StatusDot />
            {project.status}
          </span>
        ) : items.length > 0 ? (
          <span className="eyebrow text-faint">
            {pad2(items.length)} {project.itemNoun ?? "item"}
            {items.length === 1 ? "" : "s"}
          </span>
        ) : null}
      </div>

      <div
        className={cn(
          "mt-8",
          split && "md:grid md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:items-start md:gap-12",
        )}
      >
        <div>
          <p className="eyebrow text-faint">{project.categories.join(" · ")}</p>
          <h2
            className={cn(
              "mt-2 font-semibold tracking-tight text-fg",
              wide ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl",
            )}
          >
            {project.name}
          </h2>
          <p className={cn("mt-3 leading-relaxed text-muted", wide && "max-w-2xl sm:text-lg")}>
            {project.description}
          </p>

          {project.technologies.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {project.technologies.map((technology) => (
                <li key={technology}>
                  <Chip tone="muted">{technology}</Chip>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {details.length > 0 ? (
          <dl
            className={cn(
              "mt-6 divide-y divide-line rounded-2xl border border-line bg-bg/60",
              split && "md:mt-0",
            )}
          >
            {details.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 px-4 py-3 sm:px-5"
              >
                <dt className="eyebrow text-faint">{row.label}</dt>
                <dd className="text-sm text-fg">{row.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>

      {items.length > 0 ? (
        <ul
          className={cn(
            "mt-6 grid grid-cols-1",
            wide && items.length > 1 && "md:grid-cols-2 md:gap-x-12",
          )}
        >
          {items.map((item) => (
            <li key={item.name} className="border-t border-line py-4 last:pb-0">
              <h3 className="flex items-center gap-3 text-[0.9375rem] font-semibold leading-snug tracking-tight text-fg">
                {hasItemIcons ? (
                  item.icon ? (
                    <Image
                      src={item.icon}
                      alt=""
                      width={32}
                      height={32}
                      className="size-8 shrink-0 rounded-lg"
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-bg text-accent"
                    >
                      <Puzzle className="size-4" strokeWidth={1.6} />
                    </span>
                  )
                ) : null}
                {item.slug ? (
                  <Link
                    href={`/projects/${item.slug}`}
                    className="underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent/40"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <span>{item.name}</span>
                )}
                {item.status ? (
                  <span className="eyebrow rounded-full border border-line px-2 py-0.5 text-faint">
                    {item.status}
                  </span>
                ) : null}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
              {item.page || item.href ? (
                <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-2">
                  {item.page ? (
                    isExternalHref(item.page.href) ? (
                      <a
                        href={item.page.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={itemLinkClass}
                      >
                        {item.page.label}
                        <ExternalArrow />
                        <span className="sr-only">: {item.name} (opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link href={item.page.href} className={itemLinkClass}>
                        {item.page.label}
                        <ArrowRight
                          aria-hidden
                          className="size-3.5 transition-transform group-hover/link:translate-x-0.5"
                        />
                        <span className="sr-only">: {item.name}</span>
                      </Link>
                    )
                  ) : null}
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={itemLinkClass}
                    >
                      {item.linkLabel}
                      <ExternalArrow />
                      <span className="sr-only">: {item.name} (opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}

      {hasLinks ? (
        <div className="mt-auto pt-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-5">
            {website ? (
              <a href={website} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {prettyUrl(website)}
                <ExternalArrow />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
            {github ? (
              <a href={github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <GitHubIcon size={15} />
                GitHub
                <ExternalArrow />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
            {demo ? (
              <a href={demo} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Live demo
                <ExternalArrow />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
            {internal ? (
              <a href={internal.href} className={linkClass}>
                {internal.label}
                <ArrowRight
                  aria-hidden
                  className="size-3.5 transition-transform group-hover/link:translate-x-0.5"
                />
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
    </article>
  );
}
