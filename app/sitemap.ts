import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { projects } from "@/app/data/projects";
import { getProjectSlug } from "@/app/utils/slug";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/about", "/projects", "/services", "/gallery", "/resume", "/contact"];

  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now })),
    ...projects.map((p) => ({
      url: `${SITE_URL}/projects/${getProjectSlug(p)}`,
      lastModified: p.updatedAt ? new Date(p.updatedAt) : now,
    })),
  ];
}
