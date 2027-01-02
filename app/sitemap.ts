import type { MetadataRoute } from "next";
import client from "@/sanity/lib/client";
import { SITE_URL } from "@/lib/seo";

// Regenerate at most once an hour so new Sanity products appear without a redeploy.
export const revalidate = 3600;

const STATIC_ROUTES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/shop", priority: 0.9 },
  { path: "/deals", priority: 0.8 },
  // /new-arrivals and /accessories omitted while Sanity has 0 products
  // for them (pages still exist; re-add when stock is added).
  { path: "/guides/best-laptop-shop-in-karachi", priority: 0.8 },
  { path: "/laptop-shop-saddar-karachi", priority: 0.8 },
  { path: "/dell-latitude-karachi", priority: 0.8 },
  { path: "/hp-elitebook-karachi", priority: 0.8 },
  { path: "/lenovo-thinkpad-karachi", priority: 0.8 },
  { path: "/hp-probook-karachi", priority: 0.8 },
  { path: "/touch-screen-laptop-karachi", priority: 0.8 },
  { path: "/workstation-graphic-card-laptop-karachi", priority: 0.8 },
  { path: "/core-i5-laptop-karachi", priority: 0.8 },
  { path: "/core-i7-laptop-karachi", priority: 0.8 },
  { path: "/full-hd-laptop-karachi", priority: 0.8 },
  { path: "/guides/used-laptop-buying-guide-karachi", priority: 0.7 },
  { path: "/guides/laptop-generations-explained", priority: 0.7 },
  { path: "/guides/best-used-laptops-under-50000-karachi", priority: 0.7 },
  { path: "/ram", priority: 0.6 },
  { path: "/storage", priority: 0.6 },
  { path: "/about", priority: 0.5 },
  { path: "/warranty", priority: 0.4 },
  { path: "/policies", priority: 0.3 },
];

// Sanity document type -> URL prefix. Laptops are listed once under /laptop/
// (the same products also render under /shop/, which canonicalises to /laptop/).
const DYNAMIC_ROUTES: { type: string; prefix: string; priority: number }[] = [
  { type: "laptop", prefix: "/laptop/", priority: 0.8 },
  { type: "newArrivalLaptop", prefix: "/new-arrivals/", priority: 0.7 },
  { type: "laptopDeal", prefix: "/deals/", priority: 0.7 },
  { type: "laptopAccessory", prefix: "/accessories/", priority: 0.6 },
  { type: "ram", prefix: "/ram/", priority: 0.5 },
  { type: "storage", prefix: "/storage/", priority: 0.5 },
];

type SlugRow = { slug?: string; _updatedAt?: string };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: "weekly",
    priority: route.priority,
  }));

  for (const route of DYNAMIC_ROUTES) {
    try {
      const rows = await client.fetch<SlugRow[]>(
        `*[_type == $type && defined(slug.current)]{ "slug": slug.current, _updatedAt }`,
        { type: route.type }
      );
      for (const row of rows ?? []) {
        if (!row.slug) continue;
        entries.push({
          url: `${SITE_URL}${route.prefix}${row.slug}`,
          lastModified: row._updatedAt ? new Date(row._updatedAt) : undefined,
          changeFrequency: "weekly",
          priority: route.priority,
        });
      }
    } catch {
      // Sanity unreachable at build/request time: keep the static routes so
      // the sitemap (and the build) never breaks.
      continue;
    }
  }

  return entries;
}
