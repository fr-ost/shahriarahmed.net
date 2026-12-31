import { Mark } from "@/components/icons/mark";
import { SmartLink } from "@/components/ui/smart-link";
import { SocialLinks } from "@/components/ui/social-links";
import { pages, person, socials } from "@/data/portfolio";
import { contentPages, infoPages } from "@/lib/pages";
import type { PageMeta } from "@/lib/types";

// Evaluated when the page is built, so the year stays current on redeploy.
const year = new Date().getFullYear();

function PageList({ label, items }: { label: string; items: PageMeta[] }) {
  return (
    <nav aria-label={label} className="md:col-span-3">
      <p className="font-semibold">{label}</p>
      <ul className="mt-2">
        {items.map((page) => (
          <li key={page.href}>
            <SmartLink
              href={page.href}
              className="link-quiet inline-block py-1.5 text-muted hover:text-fg"
            >
              {page.label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer id="footer" className="wrap py-16 print:hidden lg:py-20">
      <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-12">
        <div className="col-span-2 md:col-span-6">
          <SmartLink href="/" className="inline-flex items-center gap-3 text-xl font-bold">
            <Mark className="size-9" />
            {person.name}
          </SmartLink>
          <p className="mt-5 max-w-sm text-muted">
            {person.title}, and {person.field} researcher at the {person.institution}.
          </p>
          <p className="mt-5">
            <SmartLink href={`mailto:${person.email}`} className="link">
              {person.email}
            </SmartLink>
          </p>
          <SocialLinks links={socials.filter((social) => social.featured)} className="mt-3" />
        </div>
        <PageList label="Explore" items={[pages.uniqueLabs, ...contentPages]} />
        <PageList label="This site" items={infoPages} />
      </div>
      <div className="small mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-line pt-6 text-faint">
        <p>
          © {year} {person.name}
        </p>
        <a href="#top" className="link-quiet hover:text-fg">
          Back to top
        </a>
      </div>
    </footer>
  );
}
