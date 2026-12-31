import { TextLink } from "@/components/ui/button";
import type { Link } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Links beside each other, e.g. at the end of an entry. */
export function LinkRow({ links, className }: { links?: Link[]; className?: string }) {
  if (!links?.length) return null;
  return (
    <ul className={cn("flex flex-wrap gap-x-7 gap-y-2", className)}>
      {links.map((link) => (
        <li key={link.href}>
          <TextLink href={link.href}>{link.label}</TextLink>
        </li>
      ))}
    </ul>
  );
}

/** A titled navigation list, e.g. the pages related to this one. */
export function LinkList({
  links,
  label,
  title = label,
  className,
}: {
  links: Link[];
  /** Accessible name of the navigation landmark. */
  label: string;
  title?: string;
  className?: string;
}) {
  if (!links.length) return null;
  return (
    <nav aria-label={label} className={className}>
      <p className="font-semibold">{title}</p>
      <ul className="mt-2 space-y-1.5">
        {links.map((link) => (
          <li key={link.href}>
            <TextLink href={link.href}>{link.label}</TextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Links to the parts of a long page, each with how much it holds. */
export function JumpLinks({
  items,
  className,
}: {
  items: { id: string; label: string; count?: number }[];
  className?: string;
}) {
  return (
    <nav aria-label="On this page" className={className}>
      <ul className="flex flex-wrap gap-2.5">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="btn btn-line btn-s">
              {item.label}
              {item.count ? <span className="font-normal tabular-nums">{item.count}</span> : null}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
