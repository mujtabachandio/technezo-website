import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import BrandLanding from "../components/BrandLanding";

const PATH = "/hp-elitebook-karachi";
const TITLE = "HP EliteBook Laptops in Karachi — Used Models & Prices";
const DESCRIPTION =
  "Used HP EliteBook laptops in Karachi at Technezo, Saddar. Live models and prices, test in person at Regal Chowk, 15-day warranty. WhatsApp 0333 2568818.";

export const metadata = pageMetadata(TITLE, DESCRIPTION, PATH);
export const revalidate = 3600;

const faqs = [
  {
    q: "Where can I buy a used HP EliteBook in Karachi?",
    a: "At Technezo, Shop #G38, Regal Trade Square, Regal Chowk, near Skin Hospital, Saddar, Karachi. Current EliteBook models are listed on this page from live stock; confirm availability on WhatsApp 0333 2568818 before visiting.",
  },
  {
    q: "EliteBook or ProBook — which should I choose?",
    a: "EliteBook is HP's premium business line, usually with a slimmer metal body and better screen and speakers. ProBook is the value business line and often costs less for similar performance. We stock both; tell us your budget on WhatsApp and we will suggest honestly from current stock.",
  },
  {
    q: "Do HP EliteBook laptops at Technezo include warranty?",
    a: "Yes, laptops include a 15-day warranty covering functional or technical faults, as stated on our Warranty page. You can also test the exact machine in the shop before paying.",
  },
];

export default function Page() {
  return (
    <BrandLanding
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      intro="HP EliteBook is HP's premium business line — slim metal bodies, comfortable keyboards and screens that stay clear and bright. In Karachi's used market it is one of the best-value ways to get a laptop that feels like a much more expensive new one. Below are the EliteBook models in our stock right now, with prices."
      brand="HP"
      titleMatch="*Elitebook*"
      familyName="HP EliteBook"
      faqs={faqs}
    >
      <h2>Why Buy a Used HP EliteBook?</h2>
      <p>
        EliteBooks were designed for executives and office fleets, so build
        quality, webcam, speakers and battery management are a step above
        home laptops. For online classes, meetings, MS Office and browsing,
        an 8th generation Core i5 EliteBook with 8GB RAM and an SSD is
        comfortable and keeps the budget sensible; 10th generation and newer
        models handle programming and heavier multitasking. Spare parts and
        chargers for common EliteBook models are easy to find in Saddar,
        which keeps long-term ownership simple. Our{" "}
        <Link href="/guides/laptop-generations-explained">
          generations guide
        </Link>{" "}
        explains the differences between generations.
      </p>
      <h2>Choosing the Right EliteBook</h2>
      <ul>
        <li>
          <strong>Students:</strong> 13.3 or 14-inch models are light to
          carry daily; prioritise battery backup and an SSD.
        </li>
        <li>
          <strong>Office and remote work:</strong> screen quality, webcam
          and keyboard comfort matter most for long days.
        </li>
        <li>
          <strong>Tight budget:</strong> ask about HP ProBook models too —
          similar performance, often a lower price.
        </li>
      </ul>
      <p>
        Compare with <Link href="/dell-latitude-karachi">Dell Latitude</Link>{" "}
        and <Link href="/lenovo-thinkpad-karachi">Lenovo ThinkPad</Link>{" "}
        models, and read our{" "}
        <Link href="/guides/used-laptop-buying-guide-karachi">
          used laptop buying guide
        </Link>{" "}
        before you visit our{" "}
        <Link href="/laptop-shop-saddar-karachi">Saddar shop</Link>.
      </p>
    </BrandLanding>
  );
}
