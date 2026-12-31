export type Theme = "light" | "dark";

/** Browser UI colours; keep in sync with `--bg` in styles/globals.css. */
export const THEME_COLORS: Record<Theme, string> = {
  light: "#ffffff",
  dark: "#160a26",
};

export const THEME_STORAGE_KEY = "theme";
