import type { AnchorHTMLAttributes } from "react";
import { isExternalHref } from "@/lib/utils";

type SmartLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/**
 * Every link of the site. Links to other pages are plain links: pages are
 * small and prepared ahead of the click (see speculationRules in
 * lib/site-script.ts), so they need no router script. Links to other websites
 * open a new tab, and screen readers say so.
 */
export function SmartLink({ href, children, ...props }: SmartLinkProps) {
  const external = isExternalHref(href);

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
      {external && !props["aria-label"] ? (
        <span className="sr-only"> (opens in a new tab)</span>
      ) : null}
    </a>
  );
}
