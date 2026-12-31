import { CloseIcon, MenuIcon, ThemeIcon } from "@/components/icons";
import { Mark } from "@/components/icons/mark";
import { SmartLink } from "@/components/ui/smart-link";
import { SocialLinks } from "@/components/ui/social-links";
import { navigation, navigationCta, person, socials } from "@/data/portfolio";

const items = [...navigation, navigationCta];

function Brand() {
  return (
    <SmartLink
      href="/"
      className="mr-auto flex items-center gap-2.5 text-xl font-bold leading-none tracking-[-0.01em]"
    >
      <Mark className="size-8" />
      {person.name}
    </SmartLink>
  );
}

/**
 * The bar at the top of every page, and the menu it opens on small screens.
 * `data-nav` lets the script in lib/site-script.ts mark the current page.
 */
export function SiteHeader() {
  return (
    <>
      <header className="site-header">
        <div className="wrap flex h-16 items-center lg:h-20">
          <Brand />
          <nav aria-label="Main" data-nav="" className="hidden lg:block">
            <ul className="flex">
              {items.map((item) => (
                <li key={item.href}>
                  <SmartLink href={item.href} className="nav-link" suppressHydrationWarning>
                    {item.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            data-theme-toggle=""
            className="icon-btn lg:-mr-3 lg:ml-2"
            aria-label="Switch between light and dark theme"
            title="Light or dark theme"
          >
            <ThemeIcon size={22} />
          </button>
          <button
            type="button"
            popoverTarget="menu"
            className="icon-btn -mr-2.5 lg:hidden"
            aria-label="Open the menu"
          >
            <MenuIcon size={26} />
          </button>
        </div>
      </header>

      <div id="menu" popover="auto" className="menu">
        <div className="wrap flex min-h-full flex-col pb-8">
          <div className="flex h-16 shrink-0 items-center">
            <Brand />
            <button
              type="button"
              popoverTarget="menu"
              popoverTargetAction="hide"
              className="icon-btn -mr-2.5"
              aria-label="Close the menu"
            >
              <CloseIcon size={26} />
            </button>
          </div>
          <nav aria-label="Menu" data-nav="" className="my-auto py-6">
            <ul>
              {items.map((item) => (
                <li key={item.href}>
                  <SmartLink
                    href={item.href}
                    className="menu-link display-3"
                    suppressHydrationWarning
                  >
                    {item.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="border-t border-line pt-5">
            <SmartLink href={`mailto:${person.email}`} className="link">
              {person.email}
            </SmartLink>
            <SocialLinks
              links={socials.filter((social) => social.featured && social.id !== "email")}
              className="mt-2"
            />
          </div>
        </div>
      </div>
    </>
  );
}
