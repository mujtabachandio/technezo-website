import Link from "next/link";
import client from "@/sanity/lib/client";
import GuideShell, { articleJsonLd, faqJsonLd } from "../guides/GuideShell";

// Shared landing page for a laptop family (SEO phase 4). The model list
// comes from live Sanity stock only — no invented prices or availability.

type LaptopRow = {
  title: string;
  slug: string;
  price?: number;
  generation?: string;
  processor?: string;
  ram?: string;
  storage?: string;
};

export type BrandLandingProps = {
  path: string;
  title: string;
  description: string;
  intro: string;
  brand?: string;
  titleMatch?: string;
  // Phase 5: optional raw GROQ filter (with $params) for category pages
  // that are not a single brand family, e.g. touch screen or Core i5.
  filter?: string;
  params?: Record<string, string>;
  familyName: string;
  children: React.ReactNode;
  faqs: { q: string; a: string }[];
};

async function getModels(props: BrandLandingProps): Promise<LaptopRow[]> {
  try {
    const condition =
      props.filter ?? "brand == $brand && title match $titleMatch";
    const rows = await client.fetch<LaptopRow[]>(
      `*[_type == "laptop" && available == true && defined(slug.current)
         && (${condition})]
       | order(price asc)[0...15]
       { title, "slug": slug.current, price, generation, processor, ram, storage }`,
      props.params ?? { brand: props.brand, titleMatch: props.titleMatch }
    );
    return (rows ?? []).filter((r) => r.slug && r.title);
  } catch {
    return [];
  }
}

export default async function BrandLanding(props: BrandLandingProps) {
  const models = await getModels(props);
  return (
    <GuideShell
      title={props.title}
      intro={props.intro}
      jsonLd={[
        articleJsonLd(props.title, props.description, props.path, "Shop", "/shop"),
        faqJsonLd(props.faqs),
      ]}
      sectionLabel="Shop"
      sectionHref="/shop"
    >
      {props.children}

      <h2>Current {props.familyName} Models in Stock</h2>
      {models.length > 0 ? (
        <ul>
          {models.map((l) => {
            const specs = [l.generation, l.processor, l.ram, l.storage]
              .map((s) => s?.trim())
              .filter(Boolean)
              .join(", ");
            return (
              <li key={l.slug}>
                <Link href={`/laptop/${l.slug}`}>{l.title.trim()}</Link>
                {typeof l.price === "number" && l.price > 0 && (
                  <>
                    {" — "}
                    <strong>Rs {l.price.toLocaleString("en-PK")}</strong>
                  </>
                )}
                {specs && ` (${specs})`}
              </li>
            );
          })}
        </ul>
      ) : (
        <p>
          The live list could not be loaded just now. Browse the{" "}
          <Link href="/shop">shop page</Link> or message us on WhatsApp
          0333 2568818 for current {props.familyName} models.
        </p>
      )}
      <p>
        This list comes from our live stock and models can sell the same
        day, so confirm availability and the final price on WhatsApp
        0333 2568818 before you travel to Saddar. Every laptop can be tested
        in person at Shop #G38, Regal Trade Square, Regal Chowk, near Skin
        Hospital, Saddar, Karachi, and includes a 15-day warranty for
        functional faults, as explained on our{" "}
        <Link href="/warranty">Warranty page</Link>.
      </p>

      <h2>Frequently Asked Questions</h2>
      {props.faqs.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}
    </GuideShell>
  );
}
