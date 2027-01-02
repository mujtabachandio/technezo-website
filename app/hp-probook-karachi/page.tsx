import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import BrandLanding from "../components/BrandLanding";

const PATH = "/hp-probook-karachi";
const TITLE = "HP ProBook Laptops in Karachi — Used Models & Prices";
const DESCRIPTION =
  "Used HP ProBook laptops in Karachi at Technezo, Saddar. Live models and prices, test in person at Regal Chowk, 15-day warranty. WhatsApp 0333 2568818.";

export const metadata = pageMetadata(TITLE, DESCRIPTION, PATH);
export const revalidate = 3600;

const faqs = [
  {
    q: "Where can I buy a used HP ProBook in Karachi?",
    a: "At Technezo, Shop #G38, Regal Trade Square, Regal Chowk, near Skin Hospital, Saddar, Karachi. Current ProBook models are listed on this page from live stock; confirm availability on WhatsApp 0333 2568818 before visiting.",
  },
  {
    q: "HP ProBook vs HP EliteBook — which should I buy?",
    a: "EliteBook is HP's premium business line, usually slimmer with better screens. ProBook is the value business line: slightly thicker, but strong, easy to repair and usually cheaper for the same processor and RAM. For students and office work a ProBook is often the smarter buy.",
  },
  {
    q: "Do you have HP Folio laptops?",
    a: "HP Folio models (the slim EliteBook Folio series) come in small numbers and sell quickly. If none is listed today, message us on WhatsApp 0333 2568818 and we will tell you honestly whether one is expected, or suggest a similar slim EliteBook or ProBook from current stock.",
  },
];

export default function Page() {
  return (
    <BrandLanding
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      intro="HP ProBook is the practical business laptop: built for office fleets, easy to upgrade and repair, and usually priced below an EliteBook with the same processor. Below are the ProBook models in our stock right now, with prices."
      brand="HP"
      titleMatch="*ProBook*"
      familyName="HP ProBook"
      faqs={faqs}
    >
      <h2>Why Buy a Used HP ProBook?</h2>
      <p>
        ProBooks were made for companies, so hinges, keyboards and cooling
        are a step above home laptops, while chargers, batteries and screens
        stay easy to find in Saddar. Most used ProBooks in Karachi are
        13.3-inch or 14-inch Core i5 models — a good size for classes, MS
        Office, accounting and browsing. Our{" "}
        <Link href="/guides/laptop-generations-explained">
          generations guide
        </Link>{" "}
        explains which generation fits your work.
      </p>
      <h2>ProBook, EliteBook and Folio</h2>
      <ul>
        <li>
          <strong>HP ProBook:</strong> best value for students and office
          work; RAM and SSD upgrades are straightforward on most models.
        </li>
        <li>
          <strong>HP EliteBook:</strong> slimmer metal body and better
          display — see our{" "}
          <Link href="/hp-elitebook-karachi">EliteBook page</Link>.
        </li>
        <li>
          <strong>HP Folio:</strong> the slim Folio series is rare in used
          stock; ask on WhatsApp and we will check current availability
          honestly instead of promising a model we do not have.
        </li>
      </ul>
      <p>
        Also compare <Link href="/dell-latitude-karachi">Dell Latitude</Link>{" "}
        and <Link href="/lenovo-thinkpad-karachi">Lenovo ThinkPad</Link>, or
        browse by processor on our{" "}
        <Link href="/core-i5-laptop-karachi">Core i5 laptops</Link> page
        before visiting our{" "}
        <Link href="/laptop-shop-saddar-karachi">Saddar shop</Link>.
      </p>
    </BrandLanding>
  );
}
