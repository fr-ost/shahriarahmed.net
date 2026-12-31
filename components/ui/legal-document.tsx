import { Fragment } from "react";
import { person } from "@/data/portfolio";
import type { LegalSection } from "@/lib/types";
import { LinkRow } from "./link-list";
import { SmartLink } from "./smart-link";

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Text with the contact email turned into a mailto link. */
function WithEmail({ text }: { text: string }) {
  const parts = text.split(person.email);
  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {index > 0 ? (
            <SmartLink href={`mailto:${person.email}`} className="link">
              {person.email}
            </SmartLink>
          ) : null}
          {part}
        </Fragment>
      ))}
    </>
  );
}

interface LegalDocumentProps {
  sections: LegalSection[];
  updated: { label: string; dateTime: string };
}

/** Policy text with a "last updated" note and, on large screens, a contents list. */
export function LegalDocument({ sections, updated }: LegalDocumentProps) {
  const items = sections.map((section) => ({ ...section, id: slugify(section.heading) }));

  return (
    <div className="band">
      <div className="wrap grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <aside className="self-start lg:sticky lg:top-28 lg:col-span-4">
          <p className="text-muted">
            Last updated <time dateTime={updated.dateTime}>{updated.label}</time>
          </p>
          <nav aria-label="On this page" className="mt-6 hidden lg:block">
            <ol className="small space-y-2">
              {items.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="link-quiet text-muted hover:text-fg">
                    {item.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="space-y-12 lg:col-span-8">
          {items.map((item) => (
            <section key={item.id} id={item.id} aria-labelledby={`${item.id}-title`}>
              <h2 id={`${item.id}-title`} className="text-2xl font-semibold leading-tight">
                {item.heading}
              </h2>
              <div className="prose mt-4">
                {item.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    <WithEmail text={paragraph} />
                  </p>
                ))}
                {item.list ? (
                  <ul>
                    {item.list.map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <LinkRow links={item.links} className="mt-5" />
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
