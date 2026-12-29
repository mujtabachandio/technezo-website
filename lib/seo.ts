import type { Metadata } from "next";

export const SITE_URL = "https://www.technezo.co";
export const SITE_NAME = "Technezo";
export const WHATSAPP_NUMBER = "0333 2568818";
export const SHOP_ADDRESS =
  "Shop #G38, Regal Trade Square, Regal Chowk, Near Skin Hospital, Saddar, Karachi";

export const DEFAULT_DESCRIPTION =
  "Buy used Dell, HP and Lenovo laptops in Karachi at Technezo, " +
  SHOP_ADDRESS +
  ". WhatsApp " +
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
