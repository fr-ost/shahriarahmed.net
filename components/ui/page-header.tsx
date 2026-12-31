import type { ReactNode } from "react";
import { Wells } from "@/components/visuals/wells";
import { breadcrumbTrail } from "@/lib/pages";
import type { PageMeta } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Breadcrumbs } from "./breadcrumbs";
import { keepNamesTogether } from "./names";
import { AppIcon } from "./picture";

interface PageHeaderProps {
  page: Pick<PageMeta, "href" | "label" | "title" | "description">;
  /** Pages between Home and this one in the breadcrumb. */
  parents?: PageMeta[];
  /** Ground: lilac, violet ink or marigold. Plain when left out. */
  tone?: "soft" | "ink" | "sun";
  /** A picture in place of the plate of wells; `null` for none. */
  art?: ReactNode;
  /** An app's icon, shown above its name. */
  icon?: string;
  /** Extra content under the description, e.g. buttons. */
  children?: ReactNode;
  className?: string;
}

/**
 * Every page has its own plate: how far the reaction is ahead in each row
 * comes from the letters of the address, so it is always the same.
 */
function Plate({ seed }: { seed: string }) {
  let hash = 7;
  for (const letter of seed) hash = (hash * 31 + letter.charCodeAt(0)) >>> 0;
  const ahead = Array.from({ length: 12 }, (_, row) => (hash >>> (row * 2)) % 4);

  return (
    <div className="plate">
      <Wells cols={10} rows={12} step={(col, row) => col - 3 + ahead[row]} />
    </div>
  );
}

/** Title block of a page, with breadcrumb navigation. */
export function PageHeader({
  page,
  parents = [],
  tone,
  art,
  icon,
  children,
  className,
}: PageHeaderProps) {
  return (
    <header id="top" className={cn("page-header", tone && `on-${tone}`, className)}>
      <div className="wrap page-header-in">
        <div className={art === null ? undefined : "page-header-text"}>
          <Breadcrumbs trail={breadcrumbTrail(page, parents)} />
          {icon ? <AppIcon src={icon} size={72} className="mt-7" /> : null}
          <h1 className={cn("display-2", icon ? "mt-5" : "mt-6 lg:mt-8")}>
            {keepNamesTogether(page.title)}
          </h1>
          <p className="lead mt-5 max-w-2xl">{keepNamesTogether(page.description)}</p>
          {children}
        </div>
        {art}
      </div>
      {art === undefined ? <Plate seed={page.href} /> : null}
    </header>
  );
}
