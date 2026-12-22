import {
  ArrowRight,
  ArrowUpRight,
  BotMessageSquare,
  BriefcaseBusiness,
  Building2,
  CodeXml,
  LayoutList,
  Microscope,
  Puzzle,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { contentIcons } from "@/components/icons";
import { StatusDot } from "@/components/ui/chip";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { SmartLink } from "@/components/ui/smart-link";
import {
  currentResearch,
  experience,
  pages,
  projects,
  publications,
  sections,
  uniqueLabs,
} from "@/data/portfolio";
import { personalProjects } from "@/data/personal-projects";
import { extensions, productsUrl } from "@/data/products";
import { companyFacts, partnerStats } from "@/data/unique-labs";
import type { ProjectItem } from "@/lib/types";
import { cn } from "@/lib/utils";

/** The card's main link covers the whole card; other links sit above it. */
const stretched =
  "after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] focus-visible:outline-hidden";
const aboveStretched = "relative z-10";

const cardBase =
  "spotlight group/card flex w-full flex-col overflow-hidden rounded-[1.75rem] border p-6 transition-[border-color,box-shadow,transform] duration-500 ease-smooth hover:-translate-y-1 sm:p-8 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-accent";

function Card({
  children,
  className,
  panel = false,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  panel?: boolean;
  delay?: number;
}) {
  return (
    <Reveal as="li" delay={delay} className={cn("flex", className)}>
      <article
        className={cn(
          cardBase,
          panel
            ? "border-panel-line bg-panel text-panel-fg shadow-float"
            : "border-line bg-elevated shadow-card hover:border-line-strong hover:shadow-float",
        )}
      >
        {children}
      </article>
    </Reveal>
  );
}

function IconTile({ children, panel = false }: { children: ReactNode; panel?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-2xl border transition-colors duration-500",
        panel
          ? "border-panel-line bg-white/[0.04] text-panel-accent"
          : "border-line bg-bg text-accent group-hover/card:border-accent/30 group-hover/card:bg-accent/[0.07]",
      )}
    >
      {children}
    </span>
  );
}

const extensionLinkClass = cn(
  aboveStretched,
  "tap group/link inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-fg",
);

function ExternalArrow() {
  return (
    <ArrowUpRight
      aria-hidden
      className="size-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
    />
  );
}

const tileClass = cn(
  aboveStretched,
  "flex h-full items-center gap-3 rounded-xl border border-line bg-bg/60 p-2.5 pr-3 transition-colors hover:border-accent/40",
);

/** A small tile for one project: icon, name and a line about it. */
function ProjectTile({ item }: { item: ProjectItem }) {
  return (
    <SmartLink
      href={item.slug ? `/projects/${item.slug}` : (item.page?.href ?? item.href ?? productsUrl)}
      className={tileClass}
    >
      {item.icon ? (
        <Image
          src={item.icon}
          alt=""
          width={36}
          height={36}
          className="size-9 shrink-0 rounded-lg"
        />
      ) : null}
      <span className="min-w-0">
        <span className="flex items-center gap-2 text-sm font-semibold text-fg">
          <span className="truncate">{item.name}</span>
          {item.status ? <span className="eyebrow shrink-0 text-faint">{item.status}</span> : null}
        </span>
        <span className="mt-0.5 line-clamp-2 text-xs leading-snug text-muted">
          {item.tagline ?? item.description}
        </span>
      </span>
    </SmartLink>
  );
}

/** Tools built outside Unique Labs, and the way to the list of every work. */
function PersonalProjectsCard({ items, delay }: { items: ProjectItem[]; delay: number }) {
  return (
    <Card delay={delay} className="md:col-span-2 lg:col-span-12">
      <div className="flex items-start justify-between gap-4">
        <IconTile>
          <CodeXml aria-hidden className="size-5" strokeWidth={1.6} />
        </IconTile>
        <span className="eyebrow text-faint">{items.length} personal projects</span>
      </div>
      <h3 className="mt-8 text-xl font-semibold leading-snug tracking-[-0.02em] text-fg">
        <Link href={pages.projects.href} className={stretched}>
          Tools I built on my own, with the source code on GitHub
        </Link>
      </h3>
      <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.name}>
            <ProjectTile item={item} />
          </li>
        ))}
        <li>
          <Link href={pages.works.href} className={tileClass}>
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-elevated text-accent">
              <LayoutList aria-hidden className="size-4" strokeWidth={1.6} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-fg">{pages.works.label}</span>
              <span className="mt-0.5 line-clamp-2 text-xs leading-snug text-muted">
                {pages.works.summary}
              </span>
            </span>
          </Link>
        </li>
      </ul>
    </Card>
  );
}

/** Unique Labs' Chrome extensions: each tile opens the product's page on this site. */
function ProductsCard({ items, delay }: { items: ProjectItem[]; delay: number }) {
  return (
    <Card delay={delay} className="md:col-span-2 lg:col-span-8">
      <div className="flex items-start justify-between gap-4">
        <IconTile>
          <Puzzle aria-hidden className="size-5" strokeWidth={1.6} />
        </IconTile>
        <span className="eyebrow text-faint">{items.length} Chrome extensions</span>
      </div>
      <h3 className="mt-8 text-xl font-semibold leading-snug tracking-[-0.02em] text-fg">
        <Link href={pages.projects.href} className={stretched}>
          Products I developed at {uniqueLabs.name}
        </Link>
      </h3>
      <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <li key={item.name}>
            <ProjectTile item={item} />
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-center justify-between gap-4 pt-6">
        <a
          href={productsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={extensionLinkClass}
        >
          All products on {uniqueLabs.name}
          <ExternalArrow />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <span className="text-fg">
          <MoreArrow />
        </span>
      </div>
    </Card>
  );
}

function MoreArrow() {
  return (
    <span
      aria-hidden
      className="inline-flex size-9 items-center justify-center rounded-full border border-current/15 transition-transform duration-500 ease-smooth group-hover/card:translate-x-0.5"
    >
      <ArrowRight className="size-4" />
    </span>
  );
}

/** Homepage overview of research, the company, experience and products. */
export function Work() {
  const [latest] = publications;
  const bots = projects.find((project) => project.id === "telegram-bots");
  const recent = experience.slice(0, 3);

  return (
    <Section meta={sections.work}>
      <SectionHeading
        meta={sections.work}
        aside={
          <Link
            href={pages.projects.href}
            className="tap group/all inline-flex items-center gap-2 text-[0.9375rem] font-medium text-fg hover:text-accent"
          >
            All projects
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover/all:translate-x-0.5"
            />
          </Link>
        }
      />

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {/* Research */}
        <Card className="md:col-span-2 lg:col-span-7">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-50 transition-opacity duration-700 group-hover/card:opacity-90"
          />
          <div className="flex items-start justify-between gap-4">
            <IconTile>
              <Microscope aria-hidden className="size-5" strokeWidth={1.6} />
            </IconTile>
            <span className="eyebrow text-right text-faint">{currentResearch.context}</span>
          </div>
          <p className="eyebrow mt-10 text-accent">{pages.research.label}</p>
          <h3 className="mt-3 max-w-xl text-[clamp(1.5rem,2.6vw,2.125rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-fg">
            <Link href={pages.research.href} className={stretched}>
              {pages.research.description}
            </Link>
          </h3>
          {latest?.title ? (
            <div className="mt-8 rounded-2xl border border-line bg-bg/60 p-5">
              <p className="eyebrow text-faint">
                Latest publication
                {latest.published ? ` · ${latest.published.label}` : null}
              </p>
              <p className="mt-2 line-clamp-2 text-[0.9375rem] font-medium leading-snug text-fg">
                {latest.title}
              </p>
              {latest.journal ? (
                <p className="mt-1.5 text-sm text-muted">{latest.journal}</p>
              ) : null}
            </div>
          ) : null}
          <div className="mt-auto flex items-center justify-between gap-4 pt-8 text-fg">
            <span className="text-sm font-medium">Research &amp; publications</span>
            <MoreArrow />
          </div>
        </Card>

        {/* Unique Labs */}
        <Card panel delay={0.06} className="lg:col-span-5 lg:row-span-2">
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid-panel mask-fade-radial" />
          <div
            aria-hidden
            className="absolute -bottom-32 -right-24 -z-10 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(79_209_178/0.22),transparent)] transition-transform duration-1000 ease-smooth group-hover/card:scale-110"
          />
          <div className="flex items-start justify-between gap-4">
            <IconTile panel>
              <Building2 aria-hidden className="size-5" strokeWidth={1.6} />
            </IconTile>
            <span className="eyebrow inline-flex items-center gap-2 text-panel-muted">
              <StatusDot />
              {uniqueLabs.founderRole}
            </span>
          </div>
          <h3 className="mt-10 text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-none tracking-[-0.04em]">
            <Link href={pages.uniqueLabs.href} className={stretched}>
              Unique <span className="text-panel-accent">Labs</span>
            </Link>
          </h3>
          <p className="mt-4 max-w-sm leading-relaxed text-panel-muted">{uniqueLabs.tagline}</p>
          <p className="eyebrow mt-4 text-panel-muted">
            {companyFacts.headquarters.city} · Since {companyFacts.founded} · {partnerStats.total}{" "}
            partners
          </p>

          {/* The four core services; all of them are on /unique-labs. */}
          <ul className="mt-8 divide-y divide-panel-line border-y border-panel-line">
            {uniqueLabs.whatWeBuild
              .filter((service) => service.core)
              .map((service) => {
                const Icon = contentIcons[service.icon];
                return (
                  <li key={service.title} className="flex items-start gap-4 py-3.5 lg:py-4">
                    <Icon
                      aria-hidden
                      className="mt-0.5 size-[1.125rem] shrink-0 text-panel-accent"
                      strokeWidth={1.6}
                    />
                    <span className="min-w-0">
                      <span className="block text-[0.9375rem] text-panel-fg">{service.title}</span>
                      {/* Only where the tall card has room for it; the full text is on /unique-labs. */}
                      <span className="mt-1 hidden text-sm leading-relaxed text-panel-muted lg:block">
                        {service.description}
                      </span>
                    </span>
                  </li>
                );
              })}
          </ul>

          <div className="mt-auto flex items-center justify-between gap-4 pt-8">
            <span className="text-sm font-medium">Explore Unique Labs</span>
            <MoreArrow />
          </div>
        </Card>

        {/* Experience */}
        <Card delay={0.08} className="lg:col-span-7">
          <div className="flex items-start justify-between gap-4">
            <IconTile>
              <BriefcaseBusiness aria-hidden className="size-5" strokeWidth={1.6} />
            </IconTile>
            <span className="eyebrow text-faint">{pages.experience.label}</span>
          </div>
          <h3 className="mt-8 text-xl font-semibold tracking-[-0.02em] text-fg sm:text-2xl">
            <Link href={pages.experience.href} className={stretched}>
              {pages.experience.description}
            </Link>
          </h3>
          <ol className="mt-6 space-y-3">
            {recent.map((entry) => (
              <li key={entry.id} className="flex items-baseline gap-3">
                <span
                  aria-hidden
                  className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-accent-bright"
                />
                <span className="min-w-0 text-[0.9375rem] leading-snug">
                  <span className="font-medium text-fg">{entry.role}</span>
                  <span className="text-muted"> · {entry.organization}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-auto flex items-center justify-between gap-4 pt-8 text-fg">
            <span className="text-sm font-medium">Full timeline</span>
            <MoreArrow />
          </div>
        </Card>

        <ProductsCard items={extensions} delay={0.04} />

        {/* Telegram bots */}
        {bots?.items?.length ? (
          <Card delay={0.12} className="md:col-span-2 lg:col-span-4">
            <div className="flex items-start justify-between gap-4">
              {bots.items.length === 1 && bots.items[0].icon ? (
                <Image
                  src={bots.items[0].icon}
                  alt=""
                  width={44}
                  height={44}
                  className="size-11 rounded-xl"
                />
              ) : (
                <IconTile>
                  <BotMessageSquare aria-hidden className="size-5" strokeWidth={1.6} />
                </IconTile>
              )}
              <span className="eyebrow text-faint">
                Telegram {bots.items.length === 1 ? "bot" : "bots"}
              </span>
            </div>
            <ul className="mt-8 flex flex-1 flex-col gap-6">
              {bots.items.map((bot) => (
                <li key={bot.name} className="flex flex-1 flex-col">
                  <h3 className="text-xl font-semibold leading-snug tracking-[-0.02em] text-fg">
                    {bot.name}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                    {bot.description}
                  </p>
                  {bot.href ? (
                    <div className="mt-auto pt-6">
                      <a
                        href={bot.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={extensionLinkClass}
                      >
                        {bot.linkLabel}
                        <ExternalArrow />
                        <span className="sr-only">
                          {" "}
                          : {bot.name} on Telegram (opens in a new tab)
                        </span>
                      </a>
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </Card>
        ) : null}

        <PersonalProjectsCard items={personalProjects} delay={0.04} />
      </ul>
    </Section>
  );
}
