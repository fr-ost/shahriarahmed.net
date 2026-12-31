import { socialIcons } from "@/components/icons";
import { TextLink } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { SmartLink } from "@/components/ui/smart-link";
import { SocialLinks } from "@/components/ui/social-links";
import { contact, pages, person, sections, socialGroups, socials } from "@/data/portfolio";
import type { SocialLink } from "@/lib/types";
import { isExternalHref } from "@/lib/utils";

/** The address, large, with a button that copies it. */
export function EmailLine() {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
      <SmartLink href={`mailto:${person.email}`} className="email">
        {person.email}
      </SmartLink>
      <CopyButton value={person.email} label="Copy email" />
    </div>
  );
}

/** Home page: the email and every profile, on marigold. */
export function HomeContact() {
  const { id, title } = sections.contact;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="band on-sun">
      <div className="wrap">
        <h2 id={`${id}-title`} className="display-2">
          {title}
        </h2>
        <p className="lead mt-6 max-w-2xl">{contact.text}</p>
        <div className="mt-10">
          <EmailLine />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <SocialLinks links={socials.filter((social) => social.id !== "email")} />
          <TextLink href={pages.contact.href}>All contact options</TextLink>
        </div>
      </div>
    </section>
  );
}

function Profile({ social }: { social: SocialLink }) {
  const Icon = socialIcons[social.id];
  const name = (
    <span className="min-w-0 flex-1">
      <span className="link-quiet block font-semibold">{social.label}</span>
      <span className="small block break-words text-faint">
        {social.href ? social.handle : `Username: ${social.handle}`}
      </span>
    </span>
  );

  // No public link (e.g. a WhatsApp username): the handle, to copy.
  if (!social.href) {
    return (
      <div className="flex items-center gap-4 py-4">
        <Icon size={24} className="shrink-0" />
        {name}
        <CopyButton value={social.handle} label="Copy username" />
      </div>
    );
  }
  return (
    <SmartLink
      href={social.href}
      {...(isExternalHref(social.href) ? { rel: "me noopener noreferrer" } : {})}
      className="flex items-center gap-4 py-4"
    >
      <Icon size={24} className="shrink-0" />
      {name}
    </SmartLink>
  );
}

/** Every channel, in groups: research, professional, social. */
export function ProfileGroups() {
  return (
    <div className="grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
      {socialGroups.map((group) => {
        const links = socials.filter((social) => social.group === group.id);
        if (!links.length) return null;
        return (
          <div key={group.id}>
            <h2 id={`contact-${group.id}`} className="title">
              {group.label}
            </h2>
            <ul aria-labelledby={`contact-${group.id}`} className="rows mt-4">
              {links.map((social) => (
                <li key={social.id}>
                  <Profile social={social} />
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

/** What people usually get in touch about, each linking to more. */
export function ContactTopics() {
  return (
    <ul className="grid gap-x-8 gap-y-9 md:grid-cols-3">
      {contact.topics.map((topic) => (
        <li key={topic.title} className="border-t border-line pt-5">
          <h3 className="title">{topic.title}</h3>
          <p className="mt-2 text-muted">{topic.description}</p>
          <p className="mt-4">
            <TextLink href={topic.link.href}>{topic.link.label}</TextLink>
          </p>
        </li>
      ))}
    </ul>
  );
}
