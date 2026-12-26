import type { CSSProperties, ReactNode } from "react";
import { Aurora } from "@/components/fx/aurora";
import { breadcrumbTrail } from "@/lib/pages";
import type { PageMeta } from "@/lib/types";
import { Breadcrumbs } from "./breadcrumbs";

interface PageHeaderProps {
  page: PageMeta;
  /** Pages between Home and this one in the breadcrumb. */
  parents?: PageMeta[];
  /** Extra content under the description, e.g. tabs. */
  children?: ReactNode;
}

/** Staggered CSS entrance, as in the hero: runs on first paint. */
function rise(delay: number): CSSProperties {
  return { animationDelay: `${delay}ms` };
}

/** Keeps a name such as "Mcl-1" on one line in the large title. */
function keepNamesTogether(title: string): ReactNode {
  return title.split(/(\S+-\d\S*)/).map((part, index) =>
    index % 2 ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** Title block of a standalone page, with breadcrumb navigation. */
export function PageHeader({ page, parents = [], children }: PageHeaderProps) {
  return (
    <header id="top" className="relative isolate overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-grid-fade [--grid-fade:75%_85%_at_25%_0%]"
      />
      <Aurora fade className="opacity-80" />

      <div className="container-page">
        <Breadcrumbs
          trail={breadcrumbTrail(page, parents)}
          className="animate-rise"
          style={rise(0)}
        />

        <h1 className="mt-7 max-w-4xl text-[clamp(2.75rem,8.5vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-fg animate-settle">
          {keepNamesTogether(page.title)}
          {page.titleAccent ? (
            <>
              {" "}
              <span className="text-gradient">{page.titleAccent}</span>
            </>
          ) : null}
        </h1>
        {/* Moves in rather than fading, so it paints at once (often the
            largest element on small screens). */}
        <p
          className="mt-6 max-w-2xl text-lg leading-relaxed text-muted animate-settle sm:text-xl"
          style={rise(120)}
        >
          {page.description}
        </p>
        {children ? (
          <div className="animate-rise" style={rise(200)}>
            {children}
          </div>
        ) : null}
      </div>
    </header>
  );
}
