import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Generates /robots.txt
 *
 * AI SEO strategy:
 *  - ALLOW all search & citation bots (GPTBot, ClaudeBot, PerplexityBot, Google-Extended)
 *    so AI engines can index and cite this site.
 *  - BLOCK training-only crawlers (CCBot, Common Crawl) that scrape content
 *    for model training without providing citation value.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Standard web crawlers
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },

      // ── AI Search & Citation Bots - ALLOW ──────────────────
      // These bots power AI-generated answers that can CITE this site.
      // Blocking them means no citations from that platform.

      // OpenAI / ChatGPT
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },

      // Anthropic / Claude
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "anthropic-ai", allow: "/" },
      { userAgent: "Claude-Web", allow: "/" },

      // Perplexity
      { userAgent: "PerplexityBot", allow: "/" },

      // Google Gemini & AI Overviews
      { userAgent: "Google-Extended", allow: "/" },
      { userAgent: "Googlebot", allow: "/" },

      // Microsoft Copilot (via Bing)
      { userAgent: "Bingbot", allow: "/" },

      // Meta AI
      { userAgent: "Meta-ExternalAgent", allow: "/" },

      // You.com
      { userAgent: "YouBot", allow: "/" },

      // ── Training-Only Crawlers - BLOCK ─────────────────────
      // These scrape content solely for model training, providing
      // no citation / search value in return.
      { userAgent: "CCBot", disallow: "/" },
      { userAgent: "Omgilibot", disallow: "/" },
      { userAgent: "Omgili", disallow: "/" },
      { userAgent: "FacebookBot", disallow: "/" },
      { userAgent: "ia_archiver", disallow: "/" },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
