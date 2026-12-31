import type { AnchorHTMLAttributes, ReactNode } from "react";
import { OutIcon } from "@/components/icons";
import { cn, isExternalHref } from "@/lib/utils";
import { SmartLink } from "./smart-link";

type ButtonLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> & {
  href: string;
  children: ReactNode;
  /** `line` for the second choice beside a filled button. */
  variant?: "fill" | "line";
  size?: "m" | "s";
};

/** A link that looks like a button. Links to other websites get an arrow. */
export function ButtonLink({
  variant = "fill",
  size = "m",
  className,
  children,
  href,
  ...props
}: ButtonLinkProps) {
  return (
    <SmartLink
      href={href}
      className={cn("btn", variant === "line" && "btn-line", size === "s" && "btn-s", className)}
      {...props}
    >
      {children}
      {isExternalHref(href) ? <OutIcon size={18} className="-mr-1 shrink-0" /> : null}
    </SmartLink>
  );
}

/** A text link in the site's link style. Links to other websites get an arrow. */
export function TextLink({
  className,
  children,
  href,
  ...props
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> & {
  href: string;
  children: ReactNode;
}) {
  return (
    <SmartLink href={href} className={cn("link", className)} {...props}>
      {children}
      {isExternalHref(href) ? (
        <OutIcon size={16} className="ml-0.5 inline-block align-[-0.1em]" />
      ) : null}
    </SmartLink>
  );
}
