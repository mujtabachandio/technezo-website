import Link from "next/link";
import client from "@/sanity/lib/client";
import { pageMetadata } from "@/lib/seo";
import GuideShell, { articleJsonLd, faqJsonLd } from "../GuideShell";

const PATH = "/guides/best-used-laptops-under-50000-karachi";
const TITLE = "Best Used Laptops Under Rs 50,000 in Karachi";
const DESCRIPTION =
  "Real used laptops under Rs 50,000 at Technezo Karachi, from live stock with prices. Dell, HP and Lenovo models for students and office work in Saddar.";

export const metadata = pageMetadata(TITLE, DESCRIPTION, PATH);

// Refresh hourly so the list tracks Sanity stock like the sitemap does.
export const revalidate = 3600;

type LaptopRow = {
  title: string;
  slug: string;
  price: number;
  generation?: string;
  processor?: string;
  ram?: string;
  storage?: string;
};

const faqs = [
  {
    q: "Can I get a good used laptop under Rs 50,000 in Karachi?",
    a: "Yes. Business-class Dell, HP and Lenovo laptops with Core i5 processors, 8GB RAM and SSD storage are regularly available under Rs 50,000 in the used market. The list on this page comes from our live stock; confirm availability on WhatsApp 0333 2568818 before visiting, as models sell quickly.",
  },
  {
    q: "What specs should I expect under Rs 50,000?",
    a: "Typically a Core i5 from the 4th to 8th generation, 8GB RAM and a 128GB or 256GB SSD, depending on the model and condition. Always confirm the exact specs and test the machine in the shop before paying.",
  },
  {
    q: "Do laptops under Rs 50,000 include warranty?",
    a: "Yes, laptops at Technezo include a 15-day warranty covering functional or technical faults, as stated on our Warranty page. Keep your purchase receipt for any claim.",
  },
];

async function getBudgetLaptops(): Promise<LaptopRow[]> {
  try {
    const rows = await client.fetch<LaptopRow[]>(
      `*[_type == "laptop" && available == true && defined(slug.current)
         && price >= 10000 && price <= 50000]
       | order(price asc)[0...12]
       { title, "slug": slug.current, price, generation, processor, ram, storage }`
    );
    return (rows ?? []).filter(
      (r) => r.slug && typeof r.price === "number" && r.price >= 10000
    );
  } catch {
    return [];
  }
}

export default async function Page() {
  const laptops = await getBudgetLaptops();
  return (
    <GuideShell
      title={TITLE}
      intro="Rs 50,000 is a realistic budget for a dependable used laptop in Karachi — if you choose a business-class machine and test it properly. Below are real models from our current stock at or under that price, with the prices from our stock list."
      jsonLd={[articleJsonLd(TITLE, DESCRIPTION, PATH), faqJsonLd(faqs)]}
    >
      <h2>What Rs 50,000 Buys in the Used Market</h2>
      <p>
        In this budget you are looking at business laptops from Dell, HP and
        Lenovo — Latitude, EliteBook, ProBook and ThinkPad families — usually
        with a Core i5 processor, 8GB RAM and an SSD. That combination runs
        online classes, MS Office, browsing and accounting software smoothly,
        and the SSD is what makes the machine feel quick every day. Newer
        generations cost more, so under Rs 50,000 the smart trade is often a
        clean older-generation machine with an SSD over a newer one with a
        slow hard drive. Our{" "}
        <Link href="/guides/laptop-generations-explained">
          generations guide
        </Link>{" "}
        explains the differences.
      </p>

      <h2>Current Models Under Rs 50,000</h2>
      {laptops.length > 0 ? (
        <ul>
          {laptops.map((l) => (
            <li key={l.slug}>
              <Link href={`/laptop/${l.slug}`}>{l.title.trim()}</Link>
              {" — "}
              <strong>Rs {l.price.toLocaleString("en-PK")}</strong>
              {[l.generation, l.processor, l.ram, l.storage]
                .map((s) => s?.trim())
                .filter(Boolean)
                .join(", ") &&
                ` (${[l.generation, l.processor, l.ram, l.storage]
                  .map((s) => s?.trim())
                  .filter(Boolean)
                  .join(", ")})`}
            </li>
          ))}
        </ul>
      ) : (
        <p>
          Stock in this budget changes daily and the live list could not be
          loaded just now. Browse the <Link href="/shop">shop page</Link> or
          message us on WhatsApp 0333 2568818 for current models under
          Rs 50,000.
        </p>
      )}
      <p>
        Prices above come from our stock list and models can sell the same
        day, so confirm availability and the final price on WhatsApp
        0333 2568818 before you travel to Saddar. If the model you wanted is
        gone, tell us your budget and use and we will suggest the closest
        alternative from stock we actually have.
      </p>

      <h2>How to Choose Within This Budget</h2>
      <ul>
        <li>
          <strong>Students:</strong> prioritise battery backup, a clear screen
          and an SSD; a Core i5 with 8GB RAM covers classes and assignments.
        </li>
        <li>
          <strong>Office and shop work:</strong> a 14-inch business laptop
          with a comfortable keyboard matters more than a slightly newer
          processor.
        </li>
        <li>
          <strong>Programming:</strong> stretch toward the top of the budget
          for a newer generation and, if possible, 16GB RAM.
        </li>
        <li>
          <strong>Everyone:</strong> test battery unplugged, every keyboard
          key, Wi-Fi, speakers, webcam and charging port on the exact unit —
          the full checklist is in our{" "}
          <Link href="/guides/used-laptop-buying-guide-karachi">
            used laptop buying guide
          </Link>
          .
        </li>
      </ul>
      <p>
        Every laptop at Technezo includes a 15-day warranty for functional
        faults, as explained on our <Link href="/warranty">Warranty page</Link>
        . Visit us at Shop #G38, Regal Trade Square, Regal Chowk, near Skin
        Hospital, Saddar, Karachi, or start from the{" "}
        <Link href="/shop">full shop list</Link> and confirm on WhatsApp.
      </p>

      <h2>Frequently Asked Questions</h2>
      {faqs.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}
    </GuideShell>
  );
}
