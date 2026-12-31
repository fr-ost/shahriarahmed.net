import { THEME_COLORS, THEME_STORAGE_KEY, type Theme } from "./theme";

/**
 * The only script of the site. app/layout.tsx writes its source into <head>,
 * so it runs before the first paint: the theme is right from the start.
 * It then answers clicks for the whole page (theme button, copy buttons,
 * menu links) and marks the current page in the navigation.
 *
 * It runs in the browser on its own: no imports, and nothing from outside
 * this function except its arguments.
 */
function run(colors: Record<Theme, string>, key: string) {
  const root = document.documentElement;
  const prefersDark = matchMedia("(prefers-color-scheme: dark)");

  const savedTheme = () => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };
  /** The visitor's choice, or the system setting when there is none. */
  const applyTheme = () => {
    const saved = savedTheme();
    const theme =
      saved === "dark" || saved === "light" ? saved : prefersDark.matches ? "dark" : "light";
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", colors[theme]);
  };
  applyTheme();
  prefersDark.addEventListener("change", applyTheme);
  // Another tab changed the theme, or the page came back from the cache.
  addEventListener("storage", applyTheme);
  addEventListener("pageshow", applyTheme);

  document.addEventListener("click", (event) => {
    const target = (event.target as Element).closest<HTMLElement>(
      "[data-theme-toggle],[data-copy],[popovertarget],#menu a",
    );
    if (!target) return;

    if (target.dataset.themeToggle !== undefined) {
      try {
        localStorage.setItem(key, root.dataset.theme === "dark" ? "light" : "dark");
        applyTheme();
      } catch {
        // Storage can be blocked: change the theme for this page only.
        root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      }
    } else if (target.dataset.copy) {
      navigator.clipboard?.writeText(target.dataset.copy).then(() => {
        const status = document.getElementById("status");
        target.dataset.copied = "";
        if (status) status.textContent = "Copied";
        setTimeout(() => {
          delete target.dataset.copied;
          if (status) status.textContent = "";
        }, 2000);
      });
    } else if (target.hasAttribute("popovertarget")) {
      // Browsers from before 2024 cannot open the menu: go to the footer,
      // which lists every page.
      if (!("popover" in target)) location.hash = "footer";
    } else {
      document.getElementById("menu")?.hidePopover?.();
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    const path = location.pathname.replace(/(.)\/$/, "$1");
    for (const link of document.querySelectorAll("[data-nav] a")) {
      const href = link.getAttribute("href");
      if (path === href) link.setAttribute("aria-current", "page");
      else if (path.startsWith(`${href}/`)) link.setAttribute("aria-current", "true");
    }
  });
}

export const siteScript = `(${run})(${JSON.stringify(THEME_COLORS)},${JSON.stringify(THEME_STORAGE_KEY)})`;

/**
 * Speculation Rules, read by Chrome and Edge and ignored elsewhere: a page is
 * fetched when its link is pointed at, and prepared in full when the link is
 * pressed. Files and other sites are left alone.
 */
export const speculationRules = JSON.stringify({
  prefetch: [{ where: pages(), eagerness: "moderate" }],
  prerender: [{ where: pages(), eagerness: "conservative" }],
});

function pages() {
  return {
    and: [
      { href_matches: "/*" },
      { not: { href_matches: "/*\\.*" } },
      { not: { href_matches: "/prattohik/*" } },
    ],
  };
}
