import { LinkRow } from "@/components/ui/link-list";
import { SmartLink } from "@/components/ui/smart-link";
import { education, pages } from "@/data/portfolio";
import type { ExperienceEntry } from "@/lib/types";
import { cn } from "@/lib/utils";

/** The organisation's name, linked to its website when there is one. */
function Organization({ entry }: { entry: ExperienceEntry }) {
  if (!entry.organizationUrl) return <>{entry.organization}</>;
  return (
    <SmartLink href={entry.organizationUrl} className="link">
      {entry.organization}
    </SmartLink>
  );
}

/** Roles, newest first: when and where on the left, what on the right. */
export function ExperienceTimeline({
  entries,
  headingLevel: Heading = "h3",
}: {
  entries: ExperienceEntry[];
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ol className="rows">
      {entries.map((entry) => (
        <li key={entry.id} className="grid gap-x-10 gap-y-4 py-9 md:grid-cols-[13rem_1fr]">
          <div className="small text-faint">
            {entry.period ? (
              <p className="text-lg font-semibold text-fg">{entry.period}</p>
            ) : entry.current ? (
              <p className="text-lg font-semibold text-fg">Current</p>
            ) : null}
            {entry.location ? <p>{entry.location}</p> : null}
            <p>{entry.categories.join(", ")}</p>
          </div>
          <article>
            <Heading
              className={entry.featured ? "display-3" : "text-2xl font-semibold leading-tight"}
            >
              {entry.role}
            </Heading>
            <p className={cn("mt-1.5 font-semibold", entry.featured && "text-xl")}>
              <Organization entry={entry} />
            </p>
            <p className={cn("mt-3 max-w-3xl text-muted", entry.featured && "lead")}>
              {entry.description}
              {entry.details ? ` ${entry.details}` : null}
            </p>
            <LinkRow links={entry.links} className="mt-5" />
          </article>
        </li>
      ))}
    </ol>
  );
}

/** Degrees, the current one first. */
export function EducationList() {
  return (
    <ul className="rows">
      {education.map((entry) => (
        <li key={entry.id} className="grid gap-x-10 gap-y-1 py-7 sm:grid-cols-[1fr_auto]">
          <h3 className="title">
            {entry.degree} in {entry.field}
          </h3>
          <p className="font-semibold tabular-nums sm:text-right">{entry.period ?? entry.status}</p>
          <p className="text-muted sm:col-span-2">
            {entry.institution}, {entry.location}
          </p>
        </li>
      ))}
    </ul>
  );
}

const tabs = [
  { key: "experience", label: "Professional & academic", href: pages.experience.href },
  { key: "web3", label: "Web3", href: pages.web3.href },
] as const;

/** Switches between the two experience pages. */
export function ExperienceTabs({ active }: { active: (typeof tabs)[number]["key"] }) {
  return (
    <nav aria-label="Experience pages" className="mt-8">
      <ul className="flex flex-wrap gap-2.5">
        {tabs.map((tab) => (
          <li key={tab.key}>
            <SmartLink
              href={tab.href}
              aria-current={tab.key === active ? "page" : undefined}
              className={cn("btn btn-s", tab.key !== active && "btn-line")}
            >
              {tab.label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
