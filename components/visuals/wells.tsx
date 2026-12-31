import type { CSSProperties } from "react";
import { wellColor, wellSize } from "@/lib/brand";
import { cn } from "@/lib/utils";

interface WellsProps {
  cols: number;
  rows: number;
  /** The step that has the full colour. Default: the last column. */
  full?: number;
  /** How far a well's reaction has come, in steps. Default: its column. */
  step?: (col: number, row: number) => number;
  /** Leaves wells out, e.g. behind text or a picture. */
  skip?: (col: number, row: number) => boolean;
  /** Plays the colour in once, step by step, when the page opens. */
  develop?: boolean;
  className?: string;
}

/**
 * Rows of round wells whose colour develops from left to right. One unit of
 * the drawing is a tenth of the distance between two wells, so CSS can scale
 * it: `width: calc(var(--p) * cols)`. Decoration only.
 */
export function Wells({
  cols,
  rows,
  full = cols - 1,
  step = (col) => col,
  skip,
  develop,
  className,
}: WellsProps) {
  // A line of no length with a round end is a dot, so all the wells of one
  // step are a single path.
  const steps = Array.from({ length: full + 1 }, () => "");
  for (let col = 0; col < cols; col++)
    for (let row = 0; row < rows; row++) {
      const at = Math.min(full, step(col, row));
      if (at >= 0 && !skip?.(col, row)) steps[at] += `M${col * 10 + 5} ${row * 10 + 5}h0`;
    }

  return (
    <svg
      viewBox={`0 0 ${cols * 10} ${rows * 10}`}
      fill="none"
      strokeLinecap="round"
      aria-hidden="true"
      className={cn("wells", develop && "develop", className)}
    >
      {steps.map((dots, index) =>
        dots ? (
          <path
            key={index}
            d={dots}
            stroke={wellColor(index / full)}
            strokeWidth={(wellSize(index / full) * 10).toFixed(1)}
            {...(develop ? { style: { "--i": index } as CSSProperties } : {})}
          />
        ) : null,
      )}
    </svg>
  );
}
