import { ArrowUpRight } from "lucide-react";
import { RailSegment } from "@/components/fx/rail-segment";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SmartLink } from "@/components/ui/smart-link";
import { person } from "@/data/portfolio";
import { extensions } from "@/data/products";
import {
  companyFacts,
  journey,
  leadership,
  partnerStats,
  services,
  tier1Partners,
} from "@/data/unique-labs";
import { cn } from "@/lib/utils";

/** The company's timeline, 2019 to today (www.uniquelabs.org/journey). */
export function Journey() {
  return (
    <ol className="relative">
      {journey.map((milestone, index) => {
        const last = index === journey.length - 1;
        return (
          <Reveal
            as="li"
            key={milestone.date + milestone.title}
            delay={Math.min(index, 4) * 0.04}
            className="relative grid grid-cols-[1.75rem_1fr] gap-x-4 pb-10 last:pb-0 sm:grid-cols-[2.5rem_1fr] sm:gap-x-6"
          >
            <div aria-hidden className="relative flex justify-center">
              {last ? null : <RailSegment className="bottom-[-2.5rem] top-3" />}
              <span
                className={cn(
                  "relative mt-1.5 flex items-center justify-center rounded-full border bg-bg",
                  last ? "size-5 border-accent-bright" : "size-3.5 border-line-strong",
                )}
              >
                <span
                  className={cn(
                    "rounded-full",
                    last ? "size-2.5 bg-accent-bright" : "size-1.5 bg-faint/60",
                  )}
                />
              </span>
            </div>
            <article className="grid grid-cols-1 gap-x-10 gap-y-2 pt-0.5 lg:grid-cols-[7rem_1fr]">
              <p className="text-2xl font-semibold tabular-nums tracking-[-0.03em] text-accent lg:text-3xl">
                <time dateTime={milestone.date}>{milestone.date}</time>
              </p>
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">
                  {milestone.title}
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted">{milestone.description}</p>
              </div>
            </article>
          </Reveal>
        );
      })}
    </ol>
  );
}

/** Headline numbers, as published on the company website. */
function companyStats() {
  return [
    { value: companyFacts.founded, label: "Founded" },
    { value: String(services.length), label: "Services" },
    { value: String(extensions.length), label: "Chrome extensions" },
    { value: String(partnerStats.total), label: `Partners, ${partnerStats.updated.label}` },
  ];
}

export function CompanyStats({ className }: { className?: string }) {
  return (
    <Reveal className={className}>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
        {companyStats().map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse bg-elevated p-5 sm:p-6">
            <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
            <dd className="text-3xl font-semibold tabular-nums tracking-[-0.03em] text-fg sm:text-4xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}

/** Partner count and the Tier 1 partners; the full list stays on the company website. */
export function PartnersOverview() {
  return (
    <div>
      <Reveal>
        <p className="max-w-3xl text-lg leading-relaxed text-muted">
          <strong className="font-semibold text-fg">
            {partnerStats.total} partners, {partnerStats.tier1} of them Tier 1
          </strong>{" "}
          across exchanges, launchpads, wallets and ecosystems, as of{" "}
          <time dateTime={partnerStats.updated.dateTime}>{partnerStats.updated.label}</time>. These
          are the Tier 1 partners: the most active relationships, plus IDO launchpads.
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-4">
          {tier1Partners.map((partner) => (
            <li key={partner.name} className="bg-elevated px-4 py-3.5 sm:px-5">
              <span className="block truncate font-medium text-fg">{partner.name}</span>
              <span className="mt-0.5 block truncate text-xs text-muted">{partner.role}</span>
            </li>
          ))}
          {/* Fills the last row (38 partners: 2, 3 and 4 columns) and links to the rest. */}
          <li className="col-span-2 bg-subtle sm:col-span-1 lg:col-span-2">
            <SmartLink
              href={companyFacts.pages.partnerships}
              className="tap group/more flex h-full items-center justify-between gap-3 px-4 py-3.5 text-fg transition-colors hover:text-accent sm:px-5"
            >
              <span>
                <span className="block font-medium">
                  +{partnerStats.total - tier1Partners.length} more partners
                </span>
                <span className="mt-0.5 block text-xs text-muted">On uniquelabs.org</span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-4 shrink-0 text-faint transition-colors group-hover/more:text-accent"
              />
            </SmartLink>
          </li>
        </ul>
      </Reveal>
      <Reveal delay={0.08} className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <ButtonLink href={companyFacts.pages.partnerships} variant="secondary" className="shrink-0">
          All {partnerStats.total} partners on uniquelabs.org
        </ButtonLink>
        <p className="text-sm leading-relaxed text-faint">{partnerStats.note}</p>
      </Reveal>
    </div>
  );
}

/** The leadership team, each linking to their profile on the company website. */
export function LeadershipList() {
  return (
    <Reveal>
      <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
        {leadership.map((member) => {
          const self = member.name === person.name;
          return (
            <li key={member.name} className="bg-elevated sm:last:col-span-2 lg:last:col-span-1">
              <SmartLink
                href={member.profile}
                className="tap group/lead flex h-full flex-col p-5 transition-colors hover:bg-subtle"
              >
                <span className="flex items-start justify-between gap-3 font-semibold text-fg">
                  {member.name}
                  <ArrowUpRight
                    aria-hidden
                    className="mt-0.5 size-4 shrink-0 text-faint transition-colors group-hover/lead:text-accent"
                  />
                </span>
                <span className={cn("mt-1 text-sm", self ? "text-accent" : "text-muted")}>
                  {member.position}
                </span>
              </SmartLink>
            </li>
          );
        })}
      </ul>
    </Reveal>
  );
}
