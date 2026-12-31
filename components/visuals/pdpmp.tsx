import { cn } from "@/lib/utils";

/*
 * PDPMP, the compound in the 2026 paper, drawn from its name in the abstract:
 * 4-((E)-phenyldiazenyl)-2-((E)-(2-phenylhydrazono)methyl)phenol.
 * Bond lengths are 1 and all angles 120°, y points up. Its three rings sit in
 * wells, like the ones on the home page.
 */

type Point = [x: number, y: number];

const UNIT = 40;
const px = (value: number) => Number((value * UNIT).toFixed(1));

/** The corners of a ring, clockwise from the top. */
const ring = (cx: number, cy: number): Point[] =>
  Array.from({ length: 6 }, (_, i) => {
    const angle = Math.PI / 2 - (i * Math.PI) / 3;
    return [cx + Math.cos(angle), cy + Math.sin(angle)];
  });

const centres: Point[] = [
  [-4.33, 1.5],
  [0, 0],
  [5.196, 0],
];
const [left, middle, right] = centres.map(([x, y]) => ring(x, y));

const azo1: Point = [-1.732, 1];
const azo2: Point = [-2.598, 0.5];
const carbon: Point = [1.732, 1];
const imine: Point = [2.598, 0.5];
const amine: Point = [3.464, 1];
const oxygen: Point = [1.732, -1];

/** A line between two atoms, cut short at an end with a letter. */
function line(a: Point, b: Point, { cutA = 0, cutB = 0, shift = 0 } = {}) {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const length = Math.hypot(dx, dy);
  const [ux, uy] = [dx / length, dy / length];
  const at = (p: Point, along: number) =>
    `${px(p[0] + ux * along - uy * shift)} ${px(-(p[1] + uy * along + ux * shift))}`;
  return `M${at(a, cutA)}L${at(b, -cutB)}`;
}

const LETTER = 0.3;
const bonds = [
  ...[left, middle, right].flatMap((corners) =>
    corners.flatMap((corner, i) => {
      const next = corners[(i + 1) % 6];
      const single = line(corner, next);
      // Every second bond is double: a shorter line on the inside.
      return i % 2
        ? [single]
        : [single, line(corner, next, { cutA: 0.14, cutB: 0.14, shift: -0.17 })];
    }),
  ),
  line(middle[5], azo1, { cutB: LETTER }),
  line(azo1, azo2, { cutA: LETTER, cutB: LETTER, shift: 0.075 }),
  line(azo1, azo2, { cutA: LETTER, cutB: LETTER, shift: -0.075 }),
  line(azo2, left[2], { cutA: LETTER }),
  line(middle[1], carbon),
  line(carbon, imine, { cutB: LETTER }),
  line(carbon, imine, { cutA: 0.14, cutB: LETTER, shift: -0.17 }),
  line(imine, amine, { cutA: LETTER, cutB: LETTER }),
  line(amine, right[5], { cutA: LETTER }),
  line(middle[2], oxygen, { cutB: LETTER }),
].join("");

const letters: { text: string; at: Point; start?: boolean }[] = [
  { text: "N", at: azo1 },
  { text: "N", at: azo2 },
  { text: "N", at: imine },
  { text: "N", at: amine },
  { text: "H", at: [amine[0], amine[1] + 0.56] },
  { text: "OH", at: [oxygen[0] - 0.22, oxygen[1]], start: true },
];

const wellColors = ["#ffe08a", "#ffc62e", "#ffa63d"];
const WELL = 1.5;

const view = { left: -5.95, right: 6.82, top: 3.12, bottom: -1.62 };

export function Pdpmp({ className }: { className?: string }) {
  return (
    <svg
      viewBox={[
        px(view.left),
        px(-view.top),
        px(view.right - view.left),
        px(view.top - view.bottom),
      ].join(" ")}
      role="img"
      aria-label="Structural formula of PDPMP: a phenol ring in the middle, joined to one phenyl ring by a nitrogen double bond and to another by a hydrazone group"
      className={cn("block h-auto w-full", className)}
    >
      <defs>
        <clipPath id="pdpmp-wells">
          {centres.map(([x, y]) => (
            <circle key={x} cx={px(x)} cy={px(-y)} r={px(WELL)} />
          ))}
        </clipPath>
        <g id="pdpmp">
          <path
            d={bonds}
            fill="none"
            stroke="currentColor"
            strokeWidth={px(0.075)}
            strokeLinecap="round"
          />
          <g fill="currentColor" fontSize={px(0.6)} fontWeight={650}>
            {letters.map(({ text, at, start }) => (
              <text
                key={at.join()}
                x={px(at[0])}
                y={px(-at[1] + 0.21)}
                textAnchor={start ? "start" : "middle"}
              >
                {text}
              </text>
            ))}
          </g>
        </g>
      </defs>
      {centres.map(([x, y], index) => (
        <circle key={x} cx={px(x)} cy={px(-y)} r={px(WELL)} fill={wellColors[index]} />
      ))}
      {/* In the page's text colour, and again in ink where it crosses a well. */}
      <use href="#pdpmp" />
      <use href="#pdpmp" clipPath="url(#pdpmp-wells)" color="#26103f" />
    </svg>
  );
}
