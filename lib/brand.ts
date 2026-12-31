/**
 * The colours and shapes that the pages, the share image and the icons have in
 * common. The scripts in /scripts read this file too, so it imports nothing.
 */

/** Same as `--sun` and `--ink` in styles/globals.css. */
export const SUN = "#ffc62e";
export const INK = "#26103f";

/** The outline of the "S" in a 32 by 32 square, from the display typeface (Anek Latin). */
export const markLetter =
  "M15.72 25.5Q14.23 25.5 12.92 25.31Q11.6 25.12 10.51 24.82Q9.42 24.52 8.58 24.22L8.1 19.64Q9.49 20.24 11.41 20.76Q13.33 21.27 15.45 21.27Q17.36 21.27 18.12 20.92Q18.88 20.57 18.88 19.77V19.7Q18.88 19.15 18.52 18.82Q18.17 18.5 17.3 18.25Q16.44 18 14.95 17.72Q12.6 17.26 11.04 16.62Q9.48 15.97 8.71 14.87Q7.95 13.77 7.95 11.99V11.83Q7.95 9.19 9.89 7.85Q11.83 6.5 15.65 6.5Q18 6.5 19.7 6.88Q21.4 7.25 22.64 7.76L23.13 12Q21.71 11.38 19.98 10.99Q18.24 10.6 16.33 10.6Q15.04 10.6 14.33 10.76Q13.62 10.92 13.36 11.23Q13.09 11.53 13.09 11.97V12Q13.09 12.47 13.4 12.8Q13.7 13.12 14.55 13.4Q15.4 13.67 17.05 13.99Q19.36 14.43 20.92 15.01Q22.48 15.6 23.27 16.65Q24.05 17.7 24.05 19.56V19.73Q24.05 22.66 22 24.08Q19.96 25.5 15.72 25.5Z";

/** An MTT plate from no reaction (pale yellow) to full colour (violet). */
const ramp = ["#ffe08a", "#ffc62e", "#ff9a1f", "#f2553f", "#d42f7c", "#8e2ba6", "#5b2aa8"];

const channel = (hex: string, i: number) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);

/** The colour of a well after `t` (0 to 1) of the reaction. */
export function wellColor(t: number): string {
  const x = Math.min(1, Math.max(0, t)) * (ramp.length - 1);
  const i = Math.min(ramp.length - 2, Math.floor(x));
  const mix = [0, 1, 2].map((c) => {
    const from = channel(ramp[i], c);
    return Math.round(from + (channel(ramp[i + 1], c) - from) * (x - i));
  });
  return `#${mix.map((value) => value.toString(16).padStart(2, "0")).join("")}`;
}

/** Its size, as a share of the distance between two wells: small at first. */
export function wellSize(t: number): number {
  return 0.07 + Math.min(1, Math.max(0, t)) ** 1.15 * 0.66;
}

/** The parts of the portrait, as shares of the size of its marigold disc (`.disc-photo`). */
export const PORTRAIT = { width: 1.17, left: -0.07, bottom: -0.03, height: 1.25 };
