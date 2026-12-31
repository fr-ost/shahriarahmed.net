import { TextLink } from "@/components/ui/button";
import { AppIcon, Cover } from "@/components/ui/picture";
import { SmartLink } from "@/components/ui/smart-link";
import { personalProjects } from "@/data/personal-projects";
import { productDetails } from "@/data/product-details";
import type { ImageAsset, Link, ProjectItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export interface ShelfItem {
  name: string;
  href: string;
  text: string;
  icon?: string;
  /** e.g. "Beta" or "Private". */
  status?: string;
  cover?: ImageAsset;
  slug?: string;
  /** Other places to see it, shown under it: its website, a store listing. */
  links?: Link[];
}

/**
 * A product or project with its cover, for the shelf: with its tagline, or in
 * `full` with its description and links.
 */
export function onShelf(item: ProjectItem, full = false): ShelfItem {
  const own = personalProjects.find((project) => project.slug === item.slug);
  return {
    name: item.name,
    href: `/projects/${item.slug}`,
    text: full ? item.description : (item.tagline ?? item.description),
    icon: item.icon,
    status: item.status,
    cover: item.slug ? (own?.detail ?? productDetails[item.slug])?.cover : undefined,
    slug: item.slug,
    links: full
      ? [
          ...(item.page ? [item.page] : []),
          ...(item.href ? [{ label: item.linkLabel, href: item.href }] : []),
        ]
      : undefined,
  };
}

/** How wide an item is when its row holds one, two, three or four. */
const spans = {
  1: { className: "lg:col-span-12", width: "1200px" },
  2: { className: "lg:col-span-6", width: "588px" },
  3: { className: "lg:col-span-4", width: "384px" },
  4: { className: "lg:col-span-3", width: "282px" },
};

/**
 * Products with their covers, in rows that hold as many as `rows` says, e.g.
 * [2, 3]. On phones they are one row that moves sideways, or with `stacked`
 * one below the other.
 */
export function ProductShelf({
  items,
  rows,
  stacked = false,
  headingLevel: Heading = "h3",
}: {
  items: ShelfItem[];
  rows: (keyof typeof spans)[];
  stacked?: boolean;
  headingLevel?: "h3" | "h4";
}) {
  const layout = rows.flatMap((count) => Array.from({ length: count }, () => spans[count]));

  return (
    <ul className={cn("shelf", !stacked && "shelf-row")}>
      {items.map((item, index) => {
        const span = layout[index] ?? spans[3];
        return (
          <li key={item.href} className={cn("md:col-span-6", span.className)}>
            <SmartLink href={item.href} className="product">
              {item.cover ? (
                <Cover
                  image={item.cover}
                  silent
                  sizes={`(min-width: 64rem) ${span.width}, (min-width: 48rem) 46vw, ${stacked ? "92vw" : "80vw"}`}
                  style={item.slug ? { viewTransitionName: `cover-${item.slug}` } : undefined}
                />
              ) : null}
              <span className="mt-4 flex items-start gap-3.5">
                {item.icon ? <AppIcon src={item.icon} size={44} /> : null}
                <span className="min-w-0">
                  <Heading className="title link-quiet">{item.name}</Heading>
                  <span className="small mt-0.5 block text-muted">
                    {item.status ? `${item.status}. ` : ""}
                    {item.text}
                  </span>
                </span>
              </span>
            </SmartLink>
            {item.links?.length ? (
              <p className="small ml-[3.625rem] mt-2 flex flex-wrap gap-x-5 gap-y-1">
                {item.links.map((link) => (
                  <TextLink key={link.href} href={link.href}>
                    {link.label}
                    <span className="sr-only">: {item.name}</span>
                  </TextLink>
                ))}
              </p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
