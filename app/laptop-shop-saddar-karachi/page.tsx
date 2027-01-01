import Link from "next/link";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import GuideShell, { articleJsonLd, faqJsonLd } from "../guides/GuideShell";

const PATH = "/laptop-shop-saddar-karachi";
const TITLE = "Laptop Shop in Saddar, Karachi — Technezo at Regal Chowk";
const DESCRIPTION =
  "Technezo laptop shop at Shop #G38, Regal Trade Square, Regal Chowk, Saddar, Karachi. Used Dell, HP and Lenovo laptops you can test in person. Hours, contact and directions.";

export const metadata = pageMetadata(TITLE, DESCRIPTION, PATH);

const faqs = [
  {
    q: "Where exactly is Technezo in Saddar?",
    a: "Shop #G38, Ground Floor, Regal Trade Square, Regal Chowk, near Skin Hospital, Saddar, Karachi. Regal Chowk is Karachi's main computer market, so the shop is easy to reach and you can compare with other shops in the same visit.",
  },
  {
    q: "What are Technezo's opening hours?",
    a: "Monday, Tuesday, Wednesday, Thursday and Saturday: 12:30 PM to 9:30 PM. Friday: 2:30 PM to 9:30 PM. Sunday hours are not listed, so confirm on WhatsApp 0333 2568818 before travelling on a Sunday or a public holiday.",
  },
  {
    q: "How do I contact the shop?",
    a: "WhatsApp 0333 2568818 for stock and price confirmation, call 0345 3773999, or PTCL 021 32700705. Messaging on WhatsApp before you travel is the fastest way to confirm a model is still available.",
  },
  {
    q: "Can I test a laptop before buying at the shop?",
    a: "Yes. You can check battery backup unplugged, screen, keyboard, touchpad, Wi-Fi, speakers, webcam and charging port on the exact machine you are buying. Laptops include a 15-day warranty covering functional or technical faults, as stated on our Warranty page.",
  },
];

const placeJsonLd = {
  "@context": "https://schema.org",
  "@type": "ComputerStore",
  name: "Technezo",
  url: `${SITE_URL}${PATH}`,
  telephone: "+92 333 2568818",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Shop #G38, Regal Trade Square, Regal Chowk, Near Skin Hospital",
    addressLocality: "Karachi",
    addressRegion: "Sindh",
    addressCountry: "PK",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 24.860856,
    longitude: 67.0243043,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Saturday"],
      opens: "12:30",
      closes: "21:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday"],
      opens: "14:30",
      closes: "21:30",
    },
  ],
};

export default function Page() {
  return (
    <GuideShell
      title={TITLE}
      intro="Technezo is a used laptop shop in the middle of Karachi's computer market — Shop #G38, Regal Trade Square, Regal Chowk, near Skin Hospital, Saddar. Come in, test the exact machine you want, and decide without pressure."
      jsonLd={[
        articleJsonLd(TITLE, DESCRIPTION, PATH, "Shop", "/shop"),
        faqJsonLd(faqs),
        placeJsonLd,
      ]}
      sectionLabel="Shop"
      sectionHref="/shop"
    >
      <h2>Visit the Shop</h2>
      <ul>
        <li>
          <strong>Address:</strong> Shop #G38, Ground Floor, Regal Trade
          Square, Regal Chowk, near Skin Hospital, Saddar, Karachi
        </li>
        <li>
          <strong>Hours:</strong> Mon, Tue, Wed, Thu, Sat 12:30 PM – 9:30 PM;
          Fri 2:30 PM – 9:30 PM
        </li>
        <li>
          <strong>WhatsApp:</strong> 0333 2568818
        </li>
        <li>
          <strong>Call:</strong> 0345 3773999
        </li>
        <li>
          <strong>PTCL:</strong> 021 32700705
        </li>
      </ul>
      <p>
        Regal Chowk is where Karachi comes to buy computers, so the trip is
        worth it even if you are comparing: you can check our machines, then
        walk the market and compare before deciding. We would rather earn
        the sale that way than rush you. Not sure how to judge a shop? Our{" "}
        <Link href="/guides/best-laptop-shop-in-karachi">
          guide to choosing a laptop shop in Karachi
        </Link>{" "}
        lists the questions to ask us and everyone else.
      </p>

      <h2>What You Will Find in Stock</h2>
      <p>
        We deal in business-class used laptops from Dell, HP and Lenovo —{" "}
        <Link href="/dell-latitude-karachi">Dell Latitude</Link>,{" "}
        <Link href="/hp-elitebook-karachi">HP EliteBook</Link> and ProBook,
        and <Link href="/lenovo-thinkpad-karachi">Lenovo ThinkPad</Link>{" "}
        families — from budget student machines to newer-generation Core i5
        and i7 models for office and programming work. Current models and
        prices are on the <Link href="/shop">shop page</Link>, with offers on
        the <Link href="/deals">deals page</Link>. Used stock changes daily,
        so confirm your shortlist on WhatsApp before travelling.
      </p>

      <h2>Test Before You Pay</h2>
      <p>
        At the shop you can test the exact unit: battery backup unplugged,
        screen at full brightness, every keyboard key, touchpad, Wi-Fi,
        speakers, webcam, USB ports and charging pin, and confirm the RAM
        and SSD in Windows match the quote. The full checklist is in our{" "}
        <Link href="/guides/used-laptop-buying-guide-karachi">
          used laptop buying guide
        </Link>
        . Every laptop includes a <strong>15-day warranty</strong> covering
        functional or technical faults, as explained on our{" "}
        <Link href="/warranty">Warranty page</Link> — keep your receipt for
        any claim.
      </p>

      <h2>Before You Travel</h2>
      <p>
        Shortlist two or three models online, then message us on WhatsApp
        0333 2568818 with the model name or page link. We will confirm
        availability and the final price so you do not make a wasted trip to
        Saddar. If you are unsure which model fits your budget or course,
        tell us what you will use it for and we will suggest options from
        stock we actually have.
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
