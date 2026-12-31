import type { ComponentType, SVGProps } from "react";
import type { SocialId } from "@/lib/types";
import {
  FacebookIcon,
  GitHubIcon,
  GoogleScholarIcon,
  InstagramIcon,
  LinkedInIcon,
  OrcidIcon,
  TelegramIcon,
  WhatsAppIcon,
  XIcon,
} from "./brand-icons";

/*
 * The few icons the site uses, drawn here so that no page needs a script for
 * them. Decorative: the text or label beside an icon says what it does.
 */

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function LineIcon({ size = 20, children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Beside links that open another website. */
export function OutIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </LineIcon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M4 8.5h16M4 15.5h16" />
    </LineIcon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </LineIcon>
  );
}

/** A well, half light and half dark: the theme button. */
export function ThemeIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor" />
    </LineIcon>
  );
}

function MailIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7.5 8 6 8-6" />
    </LineIcon>
  );
}

/** For research profiles without a brand icon here. */
function ProfileIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M12 6.5C10 5 7 4.5 3.5 4.5v14c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2v-14c-3.5 0-6.5.5-8.5 2Zm0 0v14" />
    </LineIcon>
  );
}

export const socialIcons: Record<SocialId, ComponentType<IconProps>> = {
  scholar: GoogleScholarIcon,
  orcid: OrcidIcon,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  x: XIcon,
  email: MailIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  telegram: TelegramIcon,
  whatsapp: WhatsAppIcon,
  researchgate: ProfileIcon,
  bdresnet: ProfileIcon,
  academia: ProfileIcon,
};
