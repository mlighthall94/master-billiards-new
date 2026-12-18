import type { MetadataRoute } from "next"
import { projects } from "@/lib/projects"
import { services } from "@/lib/services-content"

const SITE_URL = "https://www.masterbilliards.co"

// Google only trusts lastmod when it reflects real content changes, so this is a
// fixed date to bump when page content changes rather than "now" on every build.
const LAST_UPDATED = new Date("2026-12-18")

export default function sitemap(): MetadataRoute.Sitemap {
  const now = LAST_UPDATED

  // Core marketing/navigation pages. These are the strongest sitelink
  // candidates, so they carry the highest priorities.
  const corePages: {
    path: string
    priority: number
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
  }[] = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/our-work", priority: 0.9, changeFrequency: "monthly" },
    { path: "/perimeter-lights", priority: 0.8, changeFrequency: "monthly" },
    { path: "/gallery", priority: 0.8, changeFrequency: "monthly" },
    { path: "/reviews", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/quote", priority: 0.8, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  ]

  const coreEntries: MetadataRoute.Sitemap = corePages.map((page) => ({
    url: `${SITE_URL}${page.path}`,
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }))

  // One page per service so each can rank for its own search terms.
  const serviceEntries: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  // Individual completed-project pages, generated straight from the data
  // source so the sitemap stays in sync automatically as projects are added
  // or removed.
  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/our-work/${project.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.6,
  }))

  // NOTE: The paid-traffic landing pages (/lp/*, /pool-table-moving,
  // /pool-table-recovering) are intentionally excluded. They are marked
  // noindex/nofollow so they never compete with the organic service pages.
  return [...coreEntries, ...serviceEntries, ...projectEntries]
}
