import type { Metadata } from "next";
// app/storage/[slug]/page.tsx
import { notFound } from 'next/navigation';
import client from '@/sanity/lib/client';
import ProductClient from './ProductClient';

export const revalidate = 60; // ISR: re-fetch every 60s

// 1. Tell Next.js which slugs to prerender
// ─── SEO metadata ─────────────────────────────────────── //
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const fallback: Metadata = {
    title: "SSD / Laptop Storage in Karachi",
    description:
      "SSD / Laptop Storage available at Technezo, Shop #G38 Regal Trade Square, Saddar, Karachi. WhatsApp 0333 2568818 for current stock and prices.",
    alternates: { canonical: `/storage/${params.slug}` },
  };
  try {
    const item = await client.fetch(
      `*[_type == "storage" && slug.current == $slug][0]{ title, description, brand, type, capacity, price }`,
      { slug: params.slug }
    );
    if (!item?.title) return fallback;
    const price =
      typeof item.price === "number" && item.price > 0
        ? ` Price: Rs ${item.price.toLocaleString("en-PK")}.`
        : "";
    const title = `${item.title} in Karachi`;
    const description =
      `${item.title} available at Technezo, Shop #G38 Regal Trade Square, ` +
      `Saddar, Karachi.${price} WhatsApp 0333 2568818 to confirm stock.`;
    return {
      title,
      description,
      alternates: { canonical: `/storage/${params.slug}` },
      openGraph: { title: `${title} | Technezo`, description, url: `/storage/${params.slug}`, type: "website" },
      twitter: { card: "summary_large_image", title: `${title} | Technezo`, description },
    };
  } catch {
    return fallback;
  }
}

export async function generateStaticParams() {
  const query = `*[_type == "storage"]{ "slug": slug.current }`;
  const products = await client.fetch<{ slug: string }[]>(query);
  return products.map((p) => ({ slug: p.slug }));
}

async function fetchProduct(slug: string) {
  const query = `*[_type=="storage" && slug.current==$slug][0]{
    _id, title, brand, type, capacity, interface,
    readSpeed, writeSpeed, price, inStock, stockQuantity,
    description,
    "image": { "asset": { "url": image.asset->url } },
    slug
  }`;
  return client.fetch<any>(query, { slug });
}

async function fetchRelated(type: string, brand: string, slug: string) {
  const relatedQuery = `*[_type=="storage" 
    && (type==$type || brand==$brand)
    && slug.current != $slug][0...4]{
      _id, title, brand, type, capacity, interface,
      readSpeed, writeSpeed, price, inStock,
      "image": { "asset": { "url": image.asset->url } },
      slug
  }`;
  return client.fetch<any[]>(relatedQuery, { type, brand, slug });
}

export default async function Page({ params }: { params: { slug: string } }) {
  const product = await fetchProduct(params.slug);
  if (!product) return notFound();

  const related = await fetchRelated(
    product.type,
    product.brand,
    params.slug
  );

  return <ProductClient product={product} relatedProducts={related} />;
}
