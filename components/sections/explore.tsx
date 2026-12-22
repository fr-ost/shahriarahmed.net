import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { contentIcons } from "@/components/icons";
import { Reveal } from "@/components/ui/reveal";
import {
  achievements,
  experience,
  pages,
  projects,
  publications,
  web3Experience,
} from "@/data/portfolio";
import { works } from "@/data/works";
import { contentPages } from "@/lib/pages";
import type { PageMeta } from "@/lib/types";
import { cn, pad2 } from "@/lib/utils";

function count(n: number, noun: string, plural = `${noun}s`) {
  return `${pad2(n)} ${n === 1 ? noun : plural}`;
}

/** What the Projects page holds, counted by kind: "09 extensions · 01 bot". */
function projectsStat(): string {
  const byNoun = new Map<string, number>();
  for (const project of projects) {
    const noun = project.itemNoun ?? "project";
    byNoun.set(noun, (byNoun.get(noun) ?? 0) + (project.items?.length || 1));
  }
  return [...byNoun].map(([noun, n]) => count(n, noun)).join(" · ");
}

/** A short, factual line about what each page holds. */
function statFor(page: PageMeta): string {
  switch (page.href) {
    case pages.research.href:
      return count(publications.length, "publication");
    case pages.projects.href:
      return projectsStat();
    case pages.works.href:
      return count(works.length, "work");
    case pages.experience.href:
      return count(experience.length, "entry", "entries");
    case pages.web3.href:
      return count(web3Experience.length, "entry", "entries");
    case pages.achievements.href:
      return count(achievements.length, "achievement");
    default:
      return "";
  }
}

/** Card linking to a page. The whole card is clickable via the title link. */
function PageCard({ page, compact = false }: { page: PageMeta; compact?: boolean }) {
  const Icon = contentIcons[page.icon ?? "paper"];

  return (
    <article
      className={cn(
        "spotlight group/page relative flex h-full flex-col rounded-3xl border border-line bg-elevated shadow-card transition-[border-color,box-shadow,transform] duration-500 ease-smooth hover:-translate-y-1 hover:border-line-strong hover:shadow-float has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-accent",
        compact ? "p-5 sm:p-6" : "p-6 sm:p-8",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={cn(
            "inline-flex items-center justify-center rounded-2xl border border-line bg-bg text-accent transition-colors duration-500 group-hover/page:border-accent/30 group-hover/page:bg-accent/[0.07]",
            compact ? "size-10" : "size-12",
          )}
        >
          <Icon aria-hidden className={compact ? "size-[1.125rem]" : "size-5"} strokeWidth={1.6} />
        </span>
        <span
          aria-hidden
          className="inline-flex size-9 items-center justify-center rounded-full border border-line text-faint transition-[color,border-color,transform] duration-500 ease-smooth group-hover/page:translate-x-0.5 group-hover/page:border-accent/40 group-hover/page:text-accent"
        >
          <ArrowRight className="size-4" />
        </span>
      </div>

      <p className={cn("eyebrow text-faint", compact ? "mt-6" : "mt-10")}>{statFor(page)}</p>
      <h3
        className={cn(
          "mt-2 font-semibold tracking-tight text-fg",
          compact ? "text-lg" : "text-2xl",
        )}
      >
        <Link
          href={page.href}
          className="focus-visible:outline-hidden after:absolute after:inset-0 after:rounded-3xl after:content-['']"
        >
          {page.label}
        </Link>
      </h3>
      {!compact && page.summary ? (
        <p className="mt-3 leading-relaxed text-muted">{page.summary}</p>
      ) : null}
    </article>
  );
}

/** Links to the other content pages, shown at the end of each page. */
export function KeepExploring({ current }: { current: string }) {
  // Four cards fill one row on large screens.
  const others = contentPages.filter((page) => page.href !== current).slice(0, 4);

  return (
    <section aria-labelledby="keep-exploring-title" className="border-t border-line py-16 sm:py-20">
      <div className="container-page">
        <h2 id="keep-exploring-title" className="eyebrow flex items-center gap-3 text-faint">
          <span aria-hidden className="h-px w-8 bg-line-strong" />
          Keep exploring
        </h2>
        <ul
          className={cn(
            "mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2",
            others.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
          )}
        >
          {others.map((page, index) => (
            <Reveal as="li" key={page.href} delay={index * 0.05}>
              <PageCard page={page} compact />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
