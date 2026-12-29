import type { Metadata } from "next";

export const SITE_URL = "https://www.technezo.co";
export const SITE_NAME = "Technezo";
export const WHATSAPP_NUMBER = "0333 2568818";
export const SHOP_ADDRESS =
  "Shop #G38, Regal Trade Square, Regal Chowk, Near Skin Hospital, Saddar, Karachi";

export const DEFAULT_DESCRIPTION =
  "Buy used Dell, HP and Lenovo laptops in Karachi at Technezo, Saddar. " +
  "WhatsApp " +
  WHATSAPP_NUMBER +
  " for current models, generations and prices.";

/** Page-level metadata with canonical + OpenGraph/Twitter, used by route layouts. */
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  options?: { noIndex?: boolean }
): Metadata {
  return {
    // default = this route's own title; template keeps "| Technezo" on
    // child pages (e.g. /shop/[slug]) that set their own title.
    title: { default: title, template: `%s | ${SITE_NAME}` },
    description,
    alternates: { canonical: path },
    ...(options?.noIndex
      ? { robots: { index: false, follow: false } }
      : {}),
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_PK",
      type: "website",
      images: [{ url: "/main-logo.jpg", alt: "Technezo — used laptops in Karachi" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: ["/main-logo.jpg"],
    },
  };
}

/** Plain-text excerpt from Sanity portable-text description, if meaningful. */
export function portableTextToPlain(blocks: unknown): string {
  if (!Array.isArray(blocks)) return "";
  const text = blocks
    .map((b: any) =>
      Array.isArray(b?.children)
        ? b.children.map((c: any) => c?.text || "").join("")
        : ""
    )
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > 20 ? text : "";
}

export interface LaptopSchemaInput {
  _id?: string;
  title: string;
  brand?: string;
  model?: string;
  processor?: string;
  generation?: string;
  ram?: string;
  storage?: string;
  condition?: string;
  price?: unknown;
  available?: boolean;
  description?: unknown;
}

/**
 * Product + Offer JSON-LD from real Sanity data only.
 * Price is included ONLY when Sanity holds a positive number — two
 * laptops currently store "-" and get no price until the owner's
 * price list updates them; schema then picks it up automatically.
 */
export function productJsonLd(
  laptop: LaptopSchemaInput,
  slug: string,
  imageUrls: string[]
) {
  const url = `${SITE_URL}/laptop/${slug}`;
  const specs = [laptop.processor, laptop.generation, laptop.ram, laptop.storage]
    .filter(Boolean)
    .join(", ");
  const description =
    portableTextToPlain(laptop.description) ||
    `Used ${laptop.title}${specs ? ` (${specs})` : ""} at Technezo, ${SHOP_ADDRESS}. WhatsApp ${WHATSAPP_NUMBER} to confirm stock.`;
  const price =
    typeof laptop.price === "number" && laptop.price > 0 ? laptop.price : null;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: laptop.title,
    ...(laptop._id ? { sku: laptop._id } : {}),
    ...(laptop.brand ? { brand: { "@type": "Brand", name: laptop.brand } } : {}),
    ...(imageUrls.length ? { image: imageUrls } : {}),
    description,
    itemCondition: "https://schema.org/UsedCondition",
    offers: {
      "@type": "Offer",
      url,
      ...(price !== null ? { price, priceCurrency: "PKR" } : {}),
      availability:
        laptop.available === true
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/UsedCondition",
      seller: { "@type": "ComputerStore", name: SITE_NAME, url: SITE_URL },
    },
  };
}

export function breadcrumbJsonLd(title: string, slug: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${SITE_URL}/shop` },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: `${SITE_URL}/laptop/${slug}`,
      },
    ],
  };
}
