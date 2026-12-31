import { TextLink } from "@/components/ui/button";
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

/** Headline numbers, as published on the company website. */
export function CompanyStats({ className }: { className?: string }) {
  const stats = [
    { value: companyFacts.founded, label: "Founded" },
    { value: partnerStats.total, label: `Partners, ${partnerStats.updated.label}` },
    { value: services.length, label: "Services" },
    { value: extensions.length, label: "Chrome extensions" },
  ];
  return (
    <div className={cn("stats", className)}>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1.5 text-muted">{stat.label}</dt>
            <dd className="display-2 tabular-nums">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The company's timeline, 2019 to today (www.uniquelabs.org/journey). */
export function Journey() {
  return (
    <ol className="rows">
      {journey.map((milestone) => (
        <li
          key={milestone.date + milestone.title}
          className="grid gap-x-8 gap-y-1 py-7 sm:grid-cols-[7rem_1fr]"
        >
          <p className="font-wide text-3xl font-[750] leading-none tracking-[-0.03em] tabular-nums">
            <time dateTime={milestone.date}>{milestone.date}</time>
          </p>
          <div>
            <h3 className="title">{milestone.title}</h3>
            <p className="mt-2 max-w-2xl text-muted">{milestone.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Partner count and the Tier 1 partners; the full list stays on the company website. */
export function PartnersOverview() {
  return (
    <>
      <p className="lead max-w-3xl">
        <strong>
          {partnerStats.total} partners, {partnerStats.tier1} of them Tier 1
        </strong>{" "}
        across exchanges, launchpads, wallets and ecosystems, as of{" "}
        <time dateTime={partnerStats.updated.dateTime}>{partnerStats.updated.label}</time>. These
        are the Tier 1 partners: the most active relationships, plus IDO launchpads.
      </p>
      <ul className="mt-10 grid grid-cols-2 gap-x-8 sm:grid-cols-3 lg:grid-cols-4">
        {tier1Partners.map((partner) => (
          <li key={partner.name} className="border-t border-line py-3.5">
            <span className="block font-semibold">{partner.name}</span>
            <span className="small block text-faint">{partner.role}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8">
        <TextLink href={companyFacts.pages.partnerships}>
          All {partnerStats.total} partners on uniquelabs.org
        </TextLink>
      </p>
      <p className="small mt-4 max-w-2xl text-faint">{partnerStats.note}</p>
    </>
  );
}

/** The leadership team, each linking to their profile on the company website. */
export function LeadershipList() {
  return (
    <ul className="rows">
      {leadership.map((member) => (
        <li key={member.name}>
          <SmartLink
            href={member.profile}
            className="group block py-4 sm:flex sm:items-baseline sm:justify-between sm:gap-x-8"
          >
            <span className="title link-quiet">{member.name}</span>
            <span
              className={cn("block", member.name === person.name ? "font-semibold" : "text-muted")}
            >
              {member.position}
            </span>
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
