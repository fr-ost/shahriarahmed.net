import {
  Award,
  Blocks,
  BookOpenText,
  BotMessageSquare,
  BriefcaseBusiness,
  Building2,
  Compass,
  ChartCandlestick,
  CodeXml,
  FlaskConical,
  Globe,
  Handshake,
  Mail,
  MapPin,
  Megaphone,
  Microscope,
  MousePointerClick,
  Puzzle,
  Rocket,
  Sparkles,
  UsersRound,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType } from "react";
import type { IconKey, SocialId } from "@/lib/types";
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

/** Maps content icon keys (from data/portfolio.ts) to icon components. */
export const contentIcons: Record<IconKey, LucideIcon> = {
  microscope: Microscope,
  flask: FlaskConical,
  building: Building2,
  paper: BookOpenText,
  pin: MapPin,
  chart: ChartCandlestick,
  automation: MousePointerClick,
  bot: BotMessageSquare,
  code: CodeXml,
  briefcase: BriefcaseBusiness,
  award: Award,
  blocks: Blocks,
  puzzle: Puzzle,
  handshake: Handshake,
  megaphone: Megaphone,
  workflow: Workflow,
  sparkles: Sparkles,
  rocket: Rocket,
  compass: Compass,
  globe: Globe,
  users: UsersRound,
};

type IconComponent = ComponentType<{ size?: number; className?: string }>;

/** For research profiles without a brand icon here. */
function ProfileIcon({ size = 18, className }: { size?: number; className?: string }) {
  return <BookOpenText size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
}

function MailIcon({ size = 18, className }: { size?: number; className?: string }) {
  return <Mail size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
}

export const socialIcons: Record<SocialId, IconComponent> = {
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
