"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type RefObject,
} from "react";
import { Mark } from "@/components/icons/mark";
import type { NavItem } from "@/lib/types";
import { cn, pad2 } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

interface NavbarProps {
  items: NavItem[];
  /** Shown as a button on large screens and last in the mobile menu. */
  cta: NavItem;
  name: string;
  title: string;
  email: string;
}

/**
 * True once the marker at the top of the page has scrolled out of view. An
 * observer rather than a scroll handler, so scrolling itself runs no script.
 */
function useScrolled(marker: RefObject<HTMLElement | null>) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!marker.current) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(marker.current);
    return () => observer.disconnect();
  }, [marker]);

  return scrolled;
}

/** Section id of a link to a homepage section ("/#about" → "about"). */
function sectionIdOf(href: string) {
  return href.startsWith("/#") ? href.slice(2) : null;
}

/**
 * On the homepage: the section that crosses a thin band just above the
 * middle of the viewport. Sections that are not in the nav clear it.
 */
function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setActive(ids.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: "-42% 0px -57% 0px" },
    );

    for (const id of ids) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [ids, enabled]);

  return enabled ? active : null;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Navbar({ items, cta, name, title, email }: NavbarProps) {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const markerRef = useRef<HTMLSpanElement>(null);
  const scrolled = useScrolled(markerRef);

  const sectionIds = useMemo(() => items.flatMap((item) => sectionIdOf(item.href) ?? []), [items]);
  const activeSection = useActiveSection(sectionIds, onHome);

  // Homepage sections are tracked while scrolling; pages match by path.
  const activeHref = onHome
    ? activeSection
      ? `/#${activeSection}`
      : null
    : (items.find(
        (item) =>
          !sectionIdOf(item.href) &&
          (pathname === item.href || pathname.startsWith(`${item.href}/`)),
      )?.href ?? null);

  // The menu belongs to the page it was opened on, so navigating closes it.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  if (menuPath !== null && menuPath !== pathname) setMenuPath(null);
  const open = menuPath === pathname;
  const setOpen = useCallback((value: boolean) => setMenuPath(value ? pathname : null), [pathname]);

  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  // Slide the active-section pill under the current link.
  useLayoutEffect(() => {
    const list = listRef.current;
    const indicator = indicatorRef.current;
    if (!list || !indicator) return;

    const update = () => {
      const target = activeHref
        ? list.querySelector<HTMLElement>(`[data-nav-key="${activeHref}"]`)
        : null;
      if (!target) {
        indicator.style.opacity = "0";
        return;
      }
      indicator.style.opacity = "1";
      indicator.style.width = `${target.offsetWidth}px`;
      indicator.style.transform = `translateX(${target.offsetLeft}px)`;
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    return () => observer.disconnect();
  }, [activeHref]);

  const closeMenu = useCallback(
    (restoreFocus = true) => {
      setOpen(false);
      if (restoreFocus) menuButtonRef.current?.focus();
    },
    [setOpen],
  );

  // While the menu is open: lock page scroll, trap focus, close on Escape
  // and when the viewport grows to the desktop layout.
  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    root.setAttribute("data-menu-open", "");

    const header = headerRef.current;
    const focusables = () =>
      Array.from(
        header?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [],
      ).filter((element) => element.offsetParent !== null);

    const firstLink = header?.querySelector<HTMLElement>("#mobile-menu a[href]");
    firstLink?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;
      const elements = focusables();
      if (elements.length === 0) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktop = window.matchMedia("(min-width: 1024px)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      root.removeAttribute("data-menu-open");
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open, closeMenu]);

  // Close the menu first so the page can scroll, then move to the section.
  // Links to other pages (or to homepage sections from another page) just
  // navigate, which closes the menu.
  function onMenuLink(event: MouseEvent<HTMLAnchorElement>, href: string) {
    const id = sectionIdOf(href);
    const target = id && onHome ? document.getElementById(id) : null;
    document.documentElement.removeAttribute("data-menu-open");
    if (!target) {
      setOpen(false);
      return;
    }
    event.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      target.focus({ preventScroll: true });
      history.pushState(null, "", `#${id}`);
    });
  }

  return (
    <>
      {/* Scrolls with the page: out of view means the page has moved (useScrolled). */}
      <span
        ref={markerRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-6 w-px"
      />
      <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 print:hidden">
        <div
          className={cn(
            "relative z-10 mx-auto transition-[max-width,padding,margin] duration-500 ease-smooth",
            scrolled || open
              ? "mt-2.5 max-w-[68rem] px-2.5 sm:mt-3 sm:px-4"
              : "mt-0 max-w-[76rem] px-0",
          )}
        >
          <nav
            aria-label="Primary"
            className={cn(
              "flex items-center justify-between gap-4 rounded-full border transition-[height,background-color,border-color,box-shadow,padding] duration-500 ease-smooth",
              scrolled || open
                ? "h-14 border-line bg-bg pl-4 pr-2 shadow-card sm:pl-5"
                : "h-20 border-transparent bg-transparent px-[clamp(1rem,4vw,3rem)]",
            )}
          >
            <Link
              href="/#top"
              className="group/brand flex items-center gap-2.5 rounded-full text-fg"
            >
              <Mark className="size-7 transition-transform duration-700 ease-smooth group-hover/brand:rotate-[60deg]" />
              <span className="flex flex-col leading-none">
                <span className="text-[0.9375rem] font-semibold tracking-tight">{name}</span>
                <span
                  className={cn(
                    "eyebrow overflow-hidden text-[0.625rem] text-faint transition-all duration-500 ease-smooth",
                    scrolled ? "mt-0 max-h-0 opacity-0" : "mt-1.5 max-h-4 opacity-100",
                  )}
                >
                  {title}
                </span>
              </span>
            </Link>

            <div ref={listRef} className="relative hidden items-center lg:flex">
              <span
                ref={indicatorRef}
                aria-hidden
                className="absolute inset-y-0 left-0 my-auto h-8 rounded-full bg-subtle opacity-0 ring-1 ring-line transition-[transform,width,opacity] duration-500 ease-smooth"
              />
              <ul className="flex items-center">
                {items.map((item) => {
                  const isActive = activeHref === item.href;
                  return (
                    <li key={item.href} data-nav-key={item.href} className="relative">
                      <Link
                        href={item.href}
                        aria-current={isActive ? (onHome ? "true" : "page") : undefined}
                        className={cn(
                          "relative block rounded-full px-3.5 py-1.5 text-sm transition-colors duration-300 xl:px-4",
                          isActive ? "text-fg" : "text-muted hover:text-fg",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="flex items-center gap-1">
              <Link
                href={cta.href}
                aria-current={pathname === cta.href ? "page" : undefined}
                className="group/cta mr-1.5 hidden h-9 items-center gap-1.5 rounded-full bg-fg pl-4 pr-3 text-sm font-medium text-bg shadow-card transition-[background-color,box-shadow] duration-300 hover:bg-fg/85 hover:shadow-float lg:inline-flex"
              >
                {cta.label}
                <ArrowRight
                  aria-hidden
                  className="size-3.5 transition-transform duration-300 ease-smooth group-hover/cta:translate-x-0.5"
                />
              </Link>
              <ThemeToggle />
              <button
                ref={menuButtonRef}
                type="button"
                className="group/menu relative inline-flex size-11 items-center justify-center rounded-full text-fg transition-colors hover:bg-subtle lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen(!open)}
              >
                <span aria-hidden className="relative block h-3 w-[1.125rem]">
                  <span className="absolute left-0 top-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-500 ease-smooth group-aria-expanded/menu:translate-y-[5.25px] group-aria-expanded/menu:rotate-45" />
                  <span className="absolute bottom-0 left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-500 ease-smooth group-aria-expanded/menu:-translate-y-[5.25px] group-aria-expanded/menu:-rotate-45" />
                </span>
              </button>
            </div>
          </nav>
        </div>

        {open ? (
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="menu-in fixed inset-0 z-0 overflow-y-auto overscroll-contain bg-bg lg:hidden"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-grid mask-fade-b opacity-60"
            />
            <div className="container-page relative flex min-h-full flex-col pb-10 pt-28">
              <nav aria-label="Mobile">
                <ul className="flex flex-col">
                  {[...items, cta].map((item, index) => (
                    <li
                      key={item.href}
                      className="menu-item-in border-b border-line"
                      style={{ animationDelay: `${60 + index * 45}ms` }}
                    >
                      <Link
                        href={item.href}
                        onClick={(event) => onMenuLink(event, item.href)}
                        aria-current={
                          activeHref === item.href ? (onHome ? "true" : "page") : undefined
                        }
                        className="group/link flex items-baseline gap-4 py-4 text-fg"
                      >
                        <span className="eyebrow w-6 text-faint group-aria-[current]/link:text-accent">
                          {pad2(index + 1)}
                        </span>
                        <span className="text-[2rem] font-semibold leading-none tracking-[-0.035em] transition-transform duration-500 ease-smooth group-hover/link:translate-x-1">
                          {item.label}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="menu-in mt-auto pt-12" style={{ animationDelay: "400ms" }}>
                <p className="eyebrow text-faint">Get in touch</p>
                <a
                  href={`mailto:${email}`}
                  className="mt-2 inline-block break-all text-xl font-medium tracking-[-0.02em] text-fg underline decoration-line-strong underline-offset-[6px] transition-colors hover:decoration-accent"
                >
                  {email}
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
