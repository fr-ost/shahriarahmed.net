import { PortraitDisc } from "@/components/ui/picture";
import { SmartLink } from "@/components/ui/smart-link";
import { pages, person } from "@/data/portfolio";

/** "About the author", under every post. */
export function AuthorBox() {
  return (
    <aside
      aria-label="About the author"
      className="flex max-w-3xl flex-col gap-6 border-t border-line pt-10 sm:flex-row sm:items-center"
    >
      <PortraitDisc sizes="140px" className="w-28 shrink-0" />
      <div>
        <p className="title">
          <SmartLink href={pages.about.href} className="link-quiet">
            {person.name}
          </SmartLink>{" "}
          <span className="font-normal text-muted">({person.fullName})</span>
        </p>
        <p className="mt-1.5 text-muted">
          {person.field} researcher at the {person.institution} and {person.title}. Based in{" "}
          {person.location.city}, {person.location.country}.
        </p>
      </div>
    </aside>
  );
}
