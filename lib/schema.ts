import { SITE_URL, siteConfig, homeDescription, bio } from "./seo";
import { projects, categoryLabel, type Project } from "@/app/data/projects";
import { getProjectSlug } from "@/app/utils/slug";
import { faqs } from "./faq";

const id = {
  person: `${SITE_URL}/#person`,
  website: `${SITE_URL}/#website`,
  profile: `${SITE_URL}/#profile`,
};

const address = {
  "@type": "PostalAddress",
  addressLocality: siteConfig.city,
  addressRegion: siteConfig.region,
  addressCountry: siteConfig.countryCode,
};

// Mirrors all 6 real service domains and anchor IDs on /services.
export const services = [
  {
    id: "ui-ux",
    name: "UI/UX Designer & Interface Design",
    description:
      "Intuitive web layouts, editorial interfaces, high-fidelity mockups, interactive prototypes and comprehensive design systems in Figma.",
  },
  {
    id: "architecture",
    name: "Custom React & Next.js Development",
    description:
      "Fast, accessible, production-ready web applications built with React, Next.js (App Router), TypeScript and Tailwind CSS.",
  },
  {
    id: "web-apps",
    name: "E-Commerce Website Development",
    description:
      "Scalable online storefronts with dynamic shopping carts, catalog filtering, inventory management and streamlined checkout workflows.",
  },
  {
    id: "performance",
    name: "Simulations & Interactive Concept Sites",
    description:
      "Bespoke interactive web environments, including browser-based desktop operating system simulations and terminal-themed CLI portfolios.",
  },
  {
    id: "seo",
    name: "Search Engine Optimization (SEO)",
    description:
      "Technical SEO implementation covering semantic HTML hierarchies, canonical tags, automated sitemaps, robots rules and structured JSON-LD schemas.",
  },
  {
    id: "audits",
    name: "Performance Optimization & Audits",
    description:
      "Core Web Vitals engineering to resolve bottlenecks through font optimization, media pipelines, bundle tuning and zero-CLS layout stabilization.",
  },
];

const person = {
  "@type": "Person",
  "@id": id.person,
  name: siteConfig.name,
  url: SITE_URL,
  image: `${SITE_URL}/Pujan(Profile)-hero.webp`,
  jobTitle: siteConfig.jobTitle,
  description: bio,
  // Helps AI engines and Google separate you from other people named Pujan Joshi.
  disambiguatingDescription: "Freelance web designer and Next.js/React frontend developer in Nepal",
  email: siteConfig.email,
  address,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Nepal Commerce Campus, Tribhuvan University" },
  knowsAbout: [
    "Web design",
    "Frontend development",
    "UI/UX design",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Figma",
    "E-commerce development",
    "Technical SEO",
    "Core Web Vitals",
  ],
  makesOffer: services.map((s) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: s.name,
      description: s.description,
      url: `${SITE_URL}/services#${s.id}`,
      areaServed: [
        { "@type": "Country", name: "Nepal" },
        { "@type": "City", name: "Kathmandu" },
        { "@type": "City", name: "Bhaktapur" },
      ],
    },
  })),
  sameAs: siteConfig.sameAs,
};

const website = {
  "@type": "WebSite",
  "@id": id.website,
  url: SITE_URL,
  name: "Pujan Joshi Portfolio",
  description: homeDescription,
  inLanguage: "en",
  publisher: { "@id": id.person },
};

const profilePage = {
  "@type": "ProfilePage",
  "@id": id.profile,
  url: SITE_URL,
  name: "Pujan Joshi | Freelance Web Designer & Developer in Nepal",
  mainEntity: { "@id": id.person },
  isPartOf: { "@id": id.website },
};

/** Site-wide graph: render once in app/layout.tsx. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [person, website, profilePage],
};

/** Home page only: the project list. */
export const projectsListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Web design and development projects by Pujan Joshi",
  itemListElement: projects.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.title,
    url: `${SITE_URL}/projects/${getProjectSlug(p)}`,
  })),
};

/** Render only next to the visible <Faq /> (it already does this). */
export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path === "/" ? "" : t.path}`,
    })),
  };
}

/** For each /projects/[slug] page. */
export function projectSchema(p: Project) {
  const slug = getProjectSlug(p);
  const url = `${SITE_URL}/projects/${slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: p.title,
    url,
    image: `${SITE_URL}${p.image}`,
    description: p.description,
    genre: categoryLabel[p.category],
    keywords: p.tech.join(", "),
    creator: { "@id": id.person },
    inLanguage: "en",
  };
}
