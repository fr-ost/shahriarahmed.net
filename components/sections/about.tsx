import { Columns } from "@/components/ui/columns";
import { Facts } from "@/components/ui/facts";
import { Markdown } from "@/components/ui/markdown";
import { about, education, pages, person, publications } from "@/data/portfolio";

/** The longer introduction: studies, research, the company and side projects. */
export function AboutBody() {
  return (
    <>
      <Markdown text={about.paragraphs.join("\n\n")} />
      <h3 className="title mt-12">Focus areas</h3>
      <p className="mt-2 max-w-3xl text-muted">{about.focusAreas.join(", ")}</p>
    </>
  );
}

/** Name, role, field and the other facts of the profile. */
export function AboutProfile() {
  return <Facts items={about.profile} />;
}

/** Education, latest publication and company, each linking to more. */
export function AboutHighlights() {
  const [degree] = education;
  const [latest] = publications;

  return (
    <Columns
      items={[
        {
          title: `${degree.degree} in ${degree.field}`,
          text: `${degree.institution}, ${degree.location}. ${degree.status}.`,
          link: { label: "View experience", href: pages.experience.href },
        },
        {
          title: latest.title ?? latest.doi,
          text: [latest.journal, latest.published?.label].filter(Boolean).join(", "),
          link: { label: "Read the paper", href: `${pages.research.href}#publications` },
        },
        {
          title: person.title,
          text: pages.uniqueLabs.description,
          link: { label: "About Unique Labs", href: pages.uniqueLabs.href },
        },
      ]}
    />
  );
}
