import type { ReactNode } from "react";

/** Keeps "Mcl-1" and "Co-Founder" on one line, for text that is set large. */
export function keepNamesTogether(text: string): ReactNode {
  return text.split(/(\S+-\d\S*|Co-Founder)/).map((part, index) =>
    index % 2 ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
