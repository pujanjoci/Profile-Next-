import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Search/answer bots: these fetch pages so AI assistants can cite you in answers.
const aiSearchBots = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
];

// Training bots: allowing them can make models know you better; it is optional.
// To opt out of training only, move these into a `disallow: "/"` rule.
const aiTrainingBots = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: [...aiSearchBots, ...aiTrainingBots], allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
