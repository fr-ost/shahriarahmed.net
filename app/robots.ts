import type { MetadataRoute } from "next";
import { site } from "@/data/portfolio";

/**
 * Search engines and AI assistants are welcome everywhere. The AI crawlers
 * are named explicitly (search, answer and training bots alike) so the
 * intent is clear to each of them; `*` already allows everything else.
 * /llms.txt and /llms-full.txt summarise the site for the same assistants.
 */
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Amazonbot",
  "DuckAssistBot",
  "meta-externalagent",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
