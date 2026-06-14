/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║              SITE CONFIGURATION - SWAP THIS             ║
 * ║  Every piece of client-specific content lives here.     ║
 * ║  Update this one file to deploy for a new client.       ║
 * ╚══════════════════════════════════════════════════════════╝
 */

// ─────────────────────────────────────────────────────────────
// CORE IDENTITY
// ─────────────────────────────────────────────────────────────
export const siteConfig = {
  name: "ClearCut Pressure Washing",
  shortName: "ClearCut",
  legalName: "ClearCut Pressure Washing LLC",
  tagline: "Tampa's Premier Pressure Washing Service",
  description:
    "Professional pressure washing for driveways, home exteriors, roofs, and decks across Tampa Bay. Licensed, insured, and 100% satisfaction guaranteed since 2014.",
  industry: "Pressure Washing",
  established: 2014,

  // ── Contact ───────────────────────────────────────────────
  phone: "(813) 555-0192",
  phoneRaw: "+18135550192", // E.164 format for schema
  email: "hello@clearcutpws.com",

  // ── Location ──────────────────────────────────────────────
  address: {
    street: "4201 W Kennedy Blvd",
    city: "Tampa",
    state: "Florida",
    stateCode: "FL",
    zip: "33609",
    country: "United States",
    countryCode: "US",
  },
  geo: {
    latitude: 27.9506,
    longitude: -82.4572,
  },
  serviceArea: [
    "Tampa",
    "Brandon",
    "Riverview",
    "South Tampa",
    "Carrollwood",
    "St. Petersburg",
    "Clearwater",
    "Wesley Chapel",
    "Lutz",
    "Land O Lakes",
  ],

  // ── Hours ─────────────────────────────────────────────────
  hours: {
    display: "Mon–Sat · 7am–6pm",
    schemaSpec: [
      {
        days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
        open: "07:00",
        close: "18:00",
      },
    ],
  },

  // ── Social & Links ────────────────────────────────────────
  url: "https://clearcutpws.com",
  social: {
    facebook: "https://facebook.com/clearcutpws",
    instagram: "https://instagram.com/clearcutpws",
    twitter: "@clearcutpws",
  },

  // ── SEO ───────────────────────────────────────────────────
  seo: {
    titleTemplate: "%s | ClearCut Pressure Washing · Tampa, FL",
    defaultTitle: "ClearCut Pressure Washing | Tampa Bay's #1 Rated Exterior Cleaning",
    defaultDescription:
      "Tampa Bay's most trusted pressure washing company. Professional driveway cleaning, house exterior washing, roof soft wash, and deck cleaning. Licensed, insured, free quotes. Call (813) 555-0192.",
    keywords: [
      "pressure washing Tampa",
      "pressure washing Tampa FL",
      "driveway cleaning Tampa",
      "house washing Tampa Bay",
      "roof soft wash Tampa",
      "deck cleaning Tampa FL",
      "exterior cleaning Brandon FL",
      "pressure washing Riverview FL",
      "Tampa Bay pressure washing company",
      "soft washing Tampa",
    ],
    ogImage: "/og-image.jpg", // Replace with real OG image before launch
    twitterCard: "summary_large_image" as const,
  },

  // ── Schema / Structured Data ──────────────────────────────
  schema: {
    type: "LocalBusiness" as const,
    priceRange: "$$",
    aggregateRating: {
      ratingValue: "5.0",
      reviewCount: "80",
      bestRating: "5",
      worstRating: "1",
    },
  },
};

// ─────────────────────────────────────────────────────────────
// HERO STATS
// ─────────────────────────────────────────────────────────────
export type HeroStat = {
  end: number;
  suffix: string;
  label: string;
  isStatic?: boolean; // skip counter animation, render as-is
};

export const heroStats: HeroStat[] = [
  { end: 500, suffix: "+", label: "Jobs Completed" },
  { end: 10, suffix: "+", label: "Years Experience" },
  { end: 100, suffix: "%", label: "Satisfaction Rate" },
  { end: 5, suffix: ".0 ★", label: "Google Rating", isStatic: true },
];

// ─────────────────────────────────────────────────────────────
// SERVICES
// ─────────────────────────────────────────────────────────────
export type ServiceItem = {
  id: string;
  title: string;
  desc: string;
  highlight: string | null;
  startingPrice?: number; // used in schema
  schemaDesc?: string;    // longer description for JSON-LD
};

export const services: ServiceItem[] = [
  {
    id: "driveway",
    title: "Driveway Cleaning",
    desc: "Blast away years of oil stains, tire marks, and embedded grime. We restore concrete and asphalt to near-new condition.",
    highlight: "Most Popular",
    startingPrice: 149,
    schemaDesc:
      "Professional high-pressure driveway and concrete cleaning. Removes oil stains, tire marks, algae, and embedded grime from concrete, asphalt, and paver driveways.",
  },
  {
    id: "house-exterior",
    title: "House Exterior",
    desc: "Safely remove mildew, algae, dirt, and years of buildup from vinyl, brick, stucco, and wood siding.",
    highlight: null,
    startingPrice: 199,
    schemaDesc:
      "Exterior house washing using soft wash and pressure wash techniques. Safe for vinyl siding, brick, stucco, and painted wood. Eliminates mold, mildew, and algae.",
  },
  {
    id: "roof",
    title: "Roof Soft Wash",
    desc: "Low-pressure treatment eliminates black streaks, moss, and lichen without risking shingle damage.",
    highlight: null,
    startingPrice: 299,
    schemaDesc:
      "Low-pressure roof soft washing service. Safely removes black streaks (Gloeocapsa magma), moss, lichen, and algae from asphalt shingles, tile, and metal roofs.",
  },
  {
    id: "deck",
    title: "Deck & Patio",
    desc: "Revive wood, composite, and concrete outdoor surfaces. Prep for sealing or staining. Ready for summer.",
    highlight: null,
    startingPrice: 149,
    schemaDesc:
      "Deck and patio pressure washing. Restores wood, composite decking, concrete, and pavers. Ideal preparation before sealing or staining.",
  },
];

// ─────────────────────────────────────────────────────────────
// PRICING TIERS
// ─────────────────────────────────────────────────────────────
export type PricingTier = {
  name: string;
  price: number;
  tagline: string;
  features: string[];
  cta: string;
  highlighted: boolean;
  badge: string | null;
};

export const pricingTiers: PricingTier[] = [
  {
    name: "Basic",
    price: 149,
    tagline: "Single-surface clean",
    features: [
      "1 surface (driveway OR patio)",
      "Up to 500 sq ft",
      "Standard pressure wash",
      "Eco-friendly solution",
      "Same-day quote",
    ],
    cta: "Get Started",
    highlighted: false,
    badge: null,
  },
  {
    name: "Standard",
    price: 299,
    tagline: "Most popular package",
    features: [
      "House exterior + driveway",
      "Up to 2,500 sq ft",
      "Soft wash option included",
      "Mildew & algae treatment",
      "Priority scheduling",
      "Satisfaction guarantee",
    ],
    cta: "Book Standard",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Premium",
    price: 499,
    tagline: "Complete property clean",
    features: [
      "Full property - everything",
      "House, driveway, deck, patio",
      "Walkways & pool area",
      "Roof soft wash included",
      "Same-week scheduling",
      "Annual maintenance plan",
      "Satisfaction guarantee",
    ],
    cta: "Go Premium",
    highlighted: false,
    badge: "Best Value",
  },
];

// ─────────────────────────────────────────────────────────────
// TESTIMONIALS
// ─────────────────────────────────────────────────────────────
export type Testimonial = {
  name: string;
  location: string;
  rating: number;
  text: string;
  initials: string;
  color: string;
  datePublished?: string; // ISO date - used in Review schema
  featured?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    name: "Mike R.",
    location: "South Tampa",
    rating: 5,
    text: "ClearCut transformed our driveway. Five years of oil stains and grime gone in a single visit. It literally looks brand new. I'll be calling them again for the house exterior this fall.",
    initials: "MR",
    color: "#2D7DD2",
    datePublished: "2026-03-15",
  },
  {
    name: "Jennifer L.",
    location: "Brandon",
    rating: 5,
    text: "Professional, fast, and incredibly thorough. They had our home's entire exterior looking like we just painted it. Three neighbors have already asked who we used. Can't recommend them enough.",
    initials: "JL",
    color: "#1a5faf",
    datePublished: "2026-04-02",
    featured: true,
  },
  {
    name: "Carlos M.",
    location: "Riverview",
    rating: 5,
    text: "Our roof was covered in black streaks for years and I thought we'd need a full replacement. ClearCut's soft wash process cleared it completely. Reasonable price, exceptional results.",
    initials: "CM",
    color: "#4A94E8",
    datePublished: "2026-05-18",
  },
];

// ─────────────────────────────────────────────────────────────
// FAQ - Core AI SEO asset. Answers should be 40–80 words,
// self-contained, and written to be cited verbatim by AI.
// ─────────────────────────────────────────────────────────────
export type FAQ = {
  question: string;
  answer: string;
};

export const faqs: FAQ[] = [
  {
    question: "How much does pressure washing cost in Tampa?",
    answer:
      "Pressure washing in Tampa typically costs $149–$499 depending on scope. ClearCut's pricing: single surface (driveway or patio) starts at $149; house exterior plus driveway starts at $299; full property packages including roof, house, driveway, deck, and walkways start at $499. Final pricing depends on property size and surface condition. Free quotes are provided within 2 hours.",
  },
  {
    question: "How often should I pressure wash my house in Florida?",
    answer:
      "Florida homes should be pressure washed at least once per year - twice yearly is ideal in high-humidity coastal areas like Tampa Bay. Florida's warm, humid climate accelerates mold, mildew, and algae growth year-round. North-facing and shaded surfaces typically accumulate growth fastest. Annual washing also protects your paint and siding from long-term moisture damage.",
  },
  {
    question: "What is the difference between pressure washing and soft washing?",
    answer:
      "Pressure washing uses high-pressure water (2,000–4,000 PSI) to remove dirt and grime from hard surfaces like concrete, brick, and stone. Soft washing uses low pressure (under 500 PSI) combined with biodegradable cleaning solutions to safely clean delicate surfaces like vinyl siding, roof shingles, and painted wood. ClearCut uses the right method for each surface - high pressure where it helps, soft wash where it's needed.",
  },
  {
    question: "Is soft washing safe for my roof?",
    answer:
      "Yes. Soft washing is the recommended method for all roof types and is endorsed by the Asphalt Roofing Manufacturers Association (ARMA). Traditional high-pressure washing can crack tiles, dislodge shingles, and void manufacturer warranties. ClearCut's low-pressure soft wash process uses professional-grade solutions to eliminate black streaks (Gloeocapsa magma bacteria), moss, and lichen safely - with results that last 3–5 years.",
  },
  {
    question: "Do I need to be home when you pressure wash?",
    answer:
      "You don't need to be home during the service as long as we have safe access to the work area and a water spigot. We do recommend being available for an initial walkthrough and final inspection if possible. Once the job is complete, we'll send you before-and-after photos and notify you when we're done. Just close all windows and doors and secure any pets before we arrive.",
  },
  {
    question: "How long does a pressure washing job take?",
    answer:
      "Job duration depends on scope: a single driveway (up to 500 sq ft) takes 45–90 minutes; a house exterior wash takes 2–4 hours; a full property package including house, driveway, deck, and roof takes 4–6 hours. We work efficiently without rushing and give you a specific time estimate when booking. Most residential jobs are completed the same morning we start.",
  },
  {
    question: "Do you offer free estimates?",
    answer:
      "Yes - all quotes are free, no-obligation, and delivered within 2 hours of your request. For standard residential jobs, we can quote remotely based on your property size and a description of the work. For larger commercial properties or unusual situations, we offer a free on-site assessment. Contact us by phone, email, or through our online form and we'll get back to you the same day.",
  },
  {
    question: "What areas of Tampa Bay do you serve?",
    answer:
      "ClearCut Pressure Washing serves the greater Tampa Bay area including Tampa, South Tampa, Brandon, Riverview, Carrollwood, Wesley Chapel, Lutz, Land O Lakes, St. Petersburg, and Clearwater. If you're unsure whether your location is in our service area, call or email us - we frequently accommodate surrounding areas and are happy to check availability for your address.",
  },
];
