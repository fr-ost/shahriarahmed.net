import { buildLlmsFullTxt } from "@/lib/llms";

// The full text of the main pages, for AI assistants (llmstxt.org),
// generated at build time from the same data as the pages.
export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
