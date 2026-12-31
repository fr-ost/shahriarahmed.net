import { AppIcon } from "@/components/ui/picture";
import { SmartLink } from "@/components/ui/smart-link";

export interface WorkRow {
  name: string;
  href: string;
  /** One line about it. */
  text: string;
  /** What it is, e.g. "Telegram bot". */
  kind?: string;
  icon?: string;
}

/** Works as rows, each one a link: icon, name, one line, and what it is. */
export function WorkRows({
  items,
  headingLevel: Heading = "h3",
}: {
  items: WorkRow[];
  headingLevel?: "h3" | "h4";
}) {
  return (
    <ul className="rows">
      {items.map((item) => (
        <li key={item.href}>
          <SmartLink href={item.href} className="group flex items-center gap-5 py-5">
            {item.icon ? <AppIcon src={item.icon} size={52} /> : null}
            <span className="grid min-w-0 flex-1 gap-x-8 sm:grid-cols-[1fr_auto] sm:items-baseline">
              <Heading className="title link-quiet">{item.name}</Heading>
              {item.kind ? (
                <span className="small order-last text-faint sm:order-none">{item.kind}</span>
              ) : null}
              <span className="text-muted sm:col-span-2">{item.text}</span>
            </span>
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
