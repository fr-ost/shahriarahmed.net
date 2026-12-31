import type { ReactNode } from "react";
import { TextLink } from "@/components/ui/button";
import { SmartLink } from "@/components/ui/smart-link";
import type { Link } from "@/lib/types";
import { cn } from "@/lib/utils";

export interface Column {
  title: string;
  /** Makes the title a link. */
  href?: string;
  /** A small line above the text, e.g. a date. */
  note?: ReactNode;
  text?: ReactNode;
  /** A link under the text. */
  link?: Link;
}

const layouts = {
  2: "sm:grid-cols-2",
  3: "md:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

/** Short texts side by side, each under a line: services, topics, features. */
export function Columns({
  items,
  cols = 3,
  headingLevel: Heading = "h3",
  className,
}: {
  items: Column[];
  cols?: 2 | 3 | 4;
  headingLevel?: "h2" | "h3" | "h4";
  className?: string;
}) {
  return (
    <ul className={cn("grid gap-x-8 gap-y-9", layouts[cols], className)}>
      {items.map((item) => (
        <li key={item.title} className="border-t border-line pt-5">
          <Heading className="title">
            {item.href ? (
              <SmartLink href={item.href} className="link-quiet">
                {item.title}
              </SmartLink>
            ) : (
              item.title
            )}
          </Heading>
          {item.note ? <p className="small mt-2 text-faint">{item.note}</p> : null}
          {item.text ? (
            <p className={cn("mt-2 text-muted", cols === 4 && "small")}>{item.text}</p>
          ) : null}
          {item.link ? (
            <p className="mt-4">
              <TextLink href={item.link.href}>{item.link.label}</TextLink>
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
