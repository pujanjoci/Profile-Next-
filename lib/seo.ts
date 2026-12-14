import type { Metadata } from "next";
import { categoryLabel, type Project } from "@/app/data/projects";
import { getProjectSlug } from "@/app/utils/slug";

/**
 * Canonical host the live site serves on (non-www 301-redirects to www).
 */
export const SITE_URL = "https://www.pujan-joshi.com.np";

export const siteConfig = {
  name: "Pujan Joshi",
  jobTitle: "Freelance Web Designer & Frontend Developer",
  email: "contact@pujan-joshi.com.np",
  twitter: "@pujanjoshi3",
  locale: "en_US",
  city: "Bhaktapur",
  region: "Bagmati Province",
  country: "Nepal",
  countryCode: "NP",
  // Approximate (Bhaktapur). Swap in exact coordinates if you like.
  geo: { lat: 27.671, lng: 85.4298 },
  ogImage: "/og-image.png",
  sameAs: [
    "https://github.com/pujanjoci",
    "https://www.linkedin.com/in/pujan-joshi-np/",
    "https://x.com/pujanjoshi3",
  ],
};

// 57 characters: fits Google's title width.
export const homeTitle = "Pujan Joshi | Freelance Web Designer & Developer in Nepal";

// 148 characters: fits the snippet length.
export const homeDescription =
  "Freelance web designer and frontend developer in Nepal. I build fast Next.js and React websites, UI/UX designs and e-commerce stores for businesses.";

// Longer entity statement reused in schema + llms.txt. Keep it factual.
export const bio =
  "Pujan Joshi is a freelance web designer and frontend developer based in Bhaktapur, Nepal (Kathmandu Valley). He designs and builds fast, responsive websites and web apps with Next.js, React, TypeScript and Tailwind CSS, and designs interfaces in Figma.";

// Google ignores <meta keywords>, but Bing and some tools read it. This list doubles as
// your content checklist: each term should appear naturally in a heading or paragraph.
export const keywords = [
  "Pujan Joshi",
  "Pujan Joshi portfolio",
  "freelance web designer",
  "freelance web designer Nepal",
  "freelance web developer Nepal",
  "web designer in Nepal",
  "web designer Kathmandu",
  "web designer Bhaktapur",
  "web developer Nepal",
  "frontend designer",
  "frontend developer",
  "frontend developer Nepal",
  "UI UX designer Nepal",
  "React developer Nepal",
  "Next.js developer Nepal",
  "Tailwind CSS developer",
  "TypeScript developer",
  "e-commerce website developer Nepal",
  "company website design Nepal",
  "portfolio website design Nepal",
  "responsive website design Nepal",
  "Figma designer Nepal",
  "hire web designer Nepal",
  "hire freelance web developer Nepal",
  "website redesign Nepal",
  "SEO friendly website Nepal",
];

/** In app/layout.tsx:  export const metadata = baseMetadata;  */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: homeTitle, template: "%s | Pujan Joshi" },
  description: homeDescription,
  applicationName: "Pujan Joshi Portfolio",
  authors: [{ name: siteConfig.name, url: SITE_URL }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "portfolio",
  keywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    title: homeTitle,
    description: homeDescription,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Pujan Joshi, freelance web designer and frontend developer in Nepal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: siteConfig.twitter,
    creator: siteConfig.twitter,
    title: homeTitle,
    description: homeDescription,
    images: [siteConfig.ogImage],
  },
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
  other: {
    // Minor local hints. Google ignores these; some directories and Bing still read them.
    "geo.region": "NP-P3",
    "geo.placename": "Bhaktapur, Kathmandu Valley, Nepal",
    "geo.position": `${siteConfig.geo.lat};${siteConfig.geo.lng}`,
    ICBM: `${siteConfig.geo.lat}, ${siteConfig.geo.lng}`,
  },
};

type PageMetaInput = { title: string; description: string; path: string; image?: string };

/** Per-page metadata: every page gets its own title, description and canonical. */
export function pageMetadata({ title, description, path, image }: PageMetaInput): Metadata {
  const img = image ?? siteConfig.ogImage;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      title,
      description,
      images: [{ url: img, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [img] },
  };
}

/**
 * Build a concise project title so the full rendered title (with " | Pujan Joshi",
 * 14 chars) stays <= 60 characters across all 23 case studies.
 */
function buildProjectTitle(p: Project): string {
  const label = categoryLabel[p.category];
  const maxPrefixLen = 46; // 46 + " | Pujan Joshi".length (14) = 60

  const full = `${p.title}: ${label} Case Study`;
  if (full.length <= maxPrefixLen) return full;

  const medium = `${p.title}: ${label}`;
  if (medium.length <= maxPrefixLen) return medium;

  const short = `${p.title} Case Study`;
  if (short.length <= maxPrefixLen) return short;

  return p.title.slice(0, maxPrefixLen).trimEnd();
}

function buildProjectDescription(p: Project): string {
  const withCredit = `${p.description} Built by Pujan Joshi.`;
  if (withCredit.length <= 160) return withCredit;
  if (p.description.length <= 160) return p.description;
  const trimmed = p.description.slice(0, 157);
  const lastSpace = trimmed.lastIndexOf(" ");
  return `${(lastSpace > 100 ? trimmed.slice(0, lastSpace) : trimmed).trimEnd()}…`;
}

/** For app/projects/[slug]/page.tsx -> generateMetadata. */
export function projectMetadata(p: Project): Metadata {
  const slug = getProjectSlug(p);
  return pageMetadata({
    title: buildProjectTitle(p),
    description: buildProjectDescription(p),
    path: `/projects/${slug}`,
    image: p.image,
  });
}

/**
 * Ready-made metadata for the static pages: `export const metadata = pageMeta.about;`
 * Titles are kept short because the layout template appends " | Pujan Joshi" (14 chars).
 */
export const pageMeta = {
  about: pageMetadata({
    title: "About Me: Web Designer & Frontend Developer",
    description:
      "About Pujan Joshi, a freelance web designer and frontend developer in Bhaktapur, Nepal: experience, education, tools and how he works with clients.",
    path: "/about",
  }),
  projects: pageMetadata({
    title: "Web Design & Development Projects",
    description:
      "Case studies of company websites, e-commerce stores, web apps and UI/UX projects built by Pujan Joshi with Next.js, React and Tailwind CSS.",
    path: "/projects",
  }),
  services: pageMetadata({
    title: "Freelance Web Design Services in Nepal",
    description:
      "UI/UX and web design, custom Next.js and React development, e-commerce websites, SEO and performance optimization for businesses in Nepal and abroad.",
    path: "/services",
  }),
  gallery: pageMetadata({
    title: "Design Gallery: UI, Branding & Graphic Work",
    description:
      "Explore UI/UX interfaces, brand visuals, and graphic design work by Pujan Joshi, freelance web designer and frontend developer in Nepal.",
    path: "/gallery",
  }),
  resume: pageMetadata({
    title: "Resume: Web Designer & Frontend Developer",
    description:
      "Resume of Pujan Joshi: freelance web developer and UI designer, previous roles in Kathmandu, education and technical skills.",
    path: "/resume",
  }),
  contact: pageMetadata({
    title: "Hire a Freelance Web Designer in Nepal",
    description:
      "Start a website or web app project with Pujan Joshi. Email contact@pujan-joshi.com.np or send a project brief. Typical reply within 24 hours.",
    path: "/contact",
  }),
};
