import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import { siteConfig, services, testimonials } from "@/config/site";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// ─────────────────────────────────────────────────────────────
// METADATA - generated from config/site.ts
// ─────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.defaultDescription,
  keywords: siteConfig.seo.keywords,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,

  // ── Open Graph ────────────────────────────────────────────
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - ${siteConfig.tagline}`,
      },
    ],
  },

  // ── Twitter / X Card ──────────────────────────────────────
  twitter: {
    card: siteConfig.seo.twitterCard,
    site: siteConfig.social.twitter,
    creator: siteConfig.social.twitter,
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [siteConfig.seo.ogImage],
  },

  // ── Indexing ──────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ── Verification (add tokens from Google/Bing when live) ──
  // verification: {
  //   google: "YOUR_GOOGLE_VERIFICATION_TOKEN",
  //   yandex: "YOUR_YANDEX_TOKEN",
  // },

  // ── Canonical ─────────────────────────────────────────────
  alternates: {
    canonical: siteConfig.url,
  },
};

// ─────────────────────────────────────────────────────────────
// JSON-LD SCHEMAS - generated from config/site.ts
// ─────────────────────────────────────────────────────────────

/** LocalBusiness + WebSite in a single @graph for cross-referencing */
function buildSiteSchema() {
  const { name, legalName, description, url, phone, phoneRaw, email,
    address, geo, hours, social, established, schema, seo } = siteConfig;

  return {
    "@context": "https://schema.org",
    "@graph": [
      // ── WebSite ─────────────────────────────────────────
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name,
        description,
        publisher: { "@id": `${url}/#business` },
        inLanguage: "en-US",
      },

      // ── LocalBusiness ───────────────────────────────────
      {
        "@type": "LocalBusiness",
        "@id": `${url}/#business`,
        name,
        legalName,
        description,
        url,
        telephone: phoneRaw,
        email,
        foundingDate: String(established),
        priceRange: schema.priceRange,
        image: `${url}${seo.ogImage}`,
        logo: `${url}/logo.png`,

        address: {
          "@type": "PostalAddress",
          streetAddress: address.street,
          addressLocality: address.city,
          addressRegion: address.stateCode,
          postalCode: address.zip,
          addressCountry: address.countryCode,
        },

        geo: {
          "@type": "GeoCoordinates",
          latitude: geo.latitude,
          longitude: geo.longitude,
        },

        openingHoursSpecification: hours.schemaSpec.map((spec) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: spec.days,
          opens: spec.open,
          closes: spec.close,
        })),

        areaServed: siteConfig.serviceArea.map((city) => ({
          "@type": "City",
          name: city,
        })),

        // Aggregate rating from config
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: schema.aggregateRating.ratingValue,
          reviewCount: schema.aggregateRating.reviewCount,
          bestRating: schema.aggregateRating.bestRating,
          worstRating: schema.aggregateRating.worstRating,
        },

        // Individual reviews (pulled from config testimonials)
        review: testimonials.map((t) => ({
          "@type": "Review",
          author: { "@type": "Person", name: t.name },
          reviewRating: {
            "@type": "Rating",
            ratingValue: String(t.rating),
            bestRating: "5",
          },
          reviewBody: t.text,
          ...(t.datePublished ? { datePublished: t.datePublished } : {}),
        })),

        // Service catalog
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${name} Services`,
          itemListElement: services.map((s, i) => ({
            "@type": "Offer",
            position: i + 1,
            itemOffered: {
              "@type": "Service",
              name: s.title,
              description: s.schemaDesc ?? s.desc,
              provider: { "@id": `${url}/#business` },
            },
            ...(s.startingPrice
              ? {
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    minPrice: s.startingPrice,
                    priceCurrency: "USD",
                  },
                }
              : {}),
          })),
        },

        sameAs: [social.facebook, social.instagram].filter(Boolean),
      },
    ],
  };
}

// ─────────────────────────────────────────────────────────────
// ROOT LAYOUT
// ─────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${inter.variable}`}
    >
      <head>
        {/* Structured data injected into <head> for all pages */}
        <JsonLd schema={buildSiteSchema()} />
      </head>
      <body className="font-body antialiased bg-[#0A1628] text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
