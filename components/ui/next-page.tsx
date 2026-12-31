import { SmartLink } from "@/components/ui/smart-link";
import type { PageMeta } from "@/lib/types";
import { keepNamesTogether } from "./names";

/** The end of a page: where to go next. */
export function NextPage({ page }: { page: PageMeta }) {
  return (
    <nav aria-label="Next page" className="band on-soft print:hidden">
      <div className="wrap">
        <SmartLink href={page.href} className="block">
          <span className="block text-muted">Next</span>
          <span className="display-2 link-quiet mt-3 block">{page.label}</span>
          <span className="lead mt-4 block max-w-2xl">
            {keepNamesTogether(page.summary ?? page.description)}
          </span>
        </SmartLink>
      </div>
    </nav>
  );
}
