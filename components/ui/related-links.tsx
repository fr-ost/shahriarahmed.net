import { SmartLink } from "@/components/ui/smart-link";
import type { Link } from "@/lib/types";
import { cn } from "@/lib/utils";

interface RelatedLinksProps {
  links: Link[];
  /** Accessible name of the navigation landmark. */
  label: string;
  title?: string;
  className?: string;
}

/** A short list of related pages, in the same box style as a project's "Links". */
export function RelatedLinks({
  links,
  label,
  title = "On this site",
  className,
}: RelatedLinksProps) {
  if (!links.length) return null;
  return (
    <nav aria-label={label} className={cn("rounded-3xl border border-line p-5", className)}>
      <p className="eyebrow text-faint">{title}</p>
      <ul className="mt-3 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <SmartLink
              href={link.href}
              className="tap text-sm font-medium text-accent hover:text-fg"
            >
              {link.label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
