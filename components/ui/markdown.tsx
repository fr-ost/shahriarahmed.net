import type { ReactNode } from "react";
import { SmartLink } from "./smart-link";
import { cn } from "@/lib/utils";

/**
 * Renders the small Markdown subset used in product descriptions:
 * paragraphs, ### headings, - and 1. lists, **bold** and [links](url).
 * Server-only, no dependency, and no HTML is injected.
 */
function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[1]) parts.push(<strong key={match.index}>{match[1]}</strong>);
    else
      parts.push(
        <SmartLink key={match.index} href={match[3]} className="link">
          {match[2]}
        </SmartLink>,
      );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

type Block =
  | { kind: "heading"; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; ordered: boolean; items: string[] };

function parse(markdown: string): Block[] {
  const blocks: Block[] = [];
  for (const chunk of markdown.trim().split(/\n\s*\n/)) {
    const lines = chunk
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    if (lines.length === 0) continue;
    if (/^#{1,6} /.test(lines[0]) && lines.length === 1) {
      blocks.push({ kind: "heading", text: lines[0].replace(/^#{1,6} /, "") });
    } else if (lines.every((line) => /^[-*] /.test(line))) {
      blocks.push({ kind: "list", ordered: false, items: lines.map((line) => line.slice(2)) });
    } else if (lines.every((line) => /^\d+\. /.test(line))) {
      blocks.push({
        kind: "list",
        ordered: true,
        items: lines.map((line) => line.replace(/^\d+\. /, "")),
      });
    } else {
      blocks.push({ kind: "paragraph", text: lines.join(" ") });
    }
  }
  return blocks;
}

export function Markdown({
  text,
  headingLevel: Heading = "h3",
  className,
}: {
  text: string;
  /** Every heading renders at this level, whatever its number of #. */
  headingLevel?: "h2" | "h3" | "h4";
  className?: string;
}) {
  return (
    <div className={cn("prose", className)}>
      {parse(text).map((block, index) => {
        if (block.kind === "heading") return <Heading key={index}>{block.text}</Heading>;
        if (block.kind === "paragraph") return <p key={index}>{inline(block.text)}</p>;
        const List = block.ordered ? "ol" : "ul";
        return (
          <List key={index}>
            {block.items.map((item, i) => (
              <li key={i}>{inline(item)}</li>
            ))}
          </List>
        );
      })}
    </div>
  );
}
