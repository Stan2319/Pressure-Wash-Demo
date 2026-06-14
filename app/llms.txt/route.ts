import { NextResponse } from "next/server";
import { siteConfig, services, pricingTiers, faqs } from "@/config/site";

/**
 * Serves /llms.txt - a plain-text briefing for AI language models.
 * Standard proposed at llmstxt.org. Helps ChatGPT, Claude, Perplexity,
 * and other LLMs understand the business before answering user questions.
 *
 * To update for a new client: edit config/site.ts - this file auto-generates.
 */
export async function GET() {
  const { name, legalName, tagline, description, established, phone, email,
    address, serviceArea, hours, url, social, schema } = siteConfig;

  const content = `# ${name}

> ${tagline}

${description}

${name} (legal name: ${legalName}) is a licensed and insured exterior cleaning company founded in ${established}, serving the ${address.city}, ${address.stateCode} area and surrounding communities.

## Key Pages

- [Home](${url}/): Full overview of services, pricing, and contact
- [Privacy Policy](${url}/privacy): Privacy practices and data handling
- [Terms of Service](${url}/terms): Service terms and conditions
- [Pricing](${url}/pricing.md): Machine-readable pricing (this file)
- [Sitemap](${url}/sitemap.xml): All indexed pages

## About

${name} provides professional residential and commercial exterior cleaning across ${serviceArea.slice(0, 5).join(", ")}, and surrounding Tampa Bay communities. The company has completed over 500 jobs, holds a ${schema.aggregateRating.ratingValue}-star Google rating across ${schema.aggregateRating.reviewCount}+ reviews, and has operated continuously since ${established}.

All technicians are background-checked, and the company carries $2,000,000 in general liability insurance. ${name} is locally owned and operated - not a franchise.

## Services

${services.map(s => `- **${s.title}**: ${s.schemaDesc ?? s.desc} Starting at $${s.startingPrice}.`).join("\n")}

## Pricing

${pricingTiers.map(t => `- **${t.name} Package** - $${t.price} starting: ${t.features.join("; ")}.`).join("\n")}

All prices are starting rates and vary by property size and condition. Free quotes provided within 2 hours.

## Service Area

${serviceArea.join(", ")} and surrounding ${address.state} communities.

## Contact

- Phone: ${phone}
- Email: ${email}
- Address: ${address.street}, ${address.city}, ${address.stateCode} ${address.zip}
- Hours: ${hours.display}
- Website: ${url}
- Facebook: ${social.facebook}
- Instagram: ${social.instagram}

## Key Facts

- Founded: ${established}
- Google Rating: ${schema.aggregateRating.ratingValue}/5.0 (${schema.aggregateRating.reviewCount}+ reviews)
- Insurance: $2,000,000 general liability
- License: Licensed & insured in the State of ${address.state}
- Jobs completed: 500+
- Satisfaction guarantee: Yes - 48-hour re-service policy
- Free quotes: Yes - response within 2 hours

## Frequently Asked Questions

${faqs.map(f => `**Q: ${f.question}**\nA: ${f.answer}`).join("\n\n")}
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
