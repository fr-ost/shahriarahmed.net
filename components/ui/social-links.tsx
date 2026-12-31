import { socialIcons } from "@/components/icons";
import type { SocialLink } from "@/lib/types";
import { cn, isExternalHref } from "@/lib/utils";
import { SmartLink } from "./smart-link";

/** Compact row of icon-only social links. Entries without a URL are skipped. */
export function SocialLinks({ links, className }: { links: SocialLink[]; className?: string }) {
  return (
    <ul className={cn("-ml-3 flex flex-wrap items-center", className)}>
      {links.map((link) => {
        if (!link.href) return null;
        const Icon = socialIcons[link.id];
        const external = isExternalHref(link.href);
        return (
          <li key={link.id}>
            <SmartLink
              href={link.href}
              {...(external ? { rel: "me noopener noreferrer" } : {})}
              aria-label={
                link.id === "email"
                  ? `Email ${link.handle}`
                  : `${link.label}: ${link.handle}${external ? " (opens in a new tab)" : ""}`
              }
              title={link.label}
              className="icon-btn"
            >
              <Icon size={20} />
            </SmartLink>
          </li>
        );
      })}
    </ul>
  );
}
