import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import BrandLanding from "../components/BrandLanding";

const PATH = "/dell-latitude-karachi";
const TITLE = "Dell Latitude Laptops in Karachi — Used Models & Prices";
const DESCRIPTION =
  "Used Dell Latitude laptops in Karachi at Technezo, Saddar. Live models and prices, test in person at Regal Chowk, 15-day warranty. WhatsApp 0333 2568818.";

export const metadata = pageMetadata(TITLE, DESCRIPTION, PATH);
export const revalidate = 3600;

const faqs = [
  {
    q: "Where can I buy a used Dell Latitude in Karachi?",
    a: "At Technezo, Shop #G38, Regal Trade Square, Regal Chowk, near Skin Hospital, Saddar, Karachi. Current Latitude models are listed on this page from live stock; confirm availability on WhatsApp 0333 2568818 before visiting.",
  },
  {
    q: "Which Dell Latitude generation should I buy?",
    a: "For classes, MS Office and browsing, an 8th generation Core i5 Latitude with 8GB RAM and an SSD is a strong value. For programming or heavier multitasking, look at 10th or 11th generation models with 16GB RAM. Tell us your work and budget on WhatsApp and we will suggest from current stock.",
  },
  {
    q: "Do Dell Latitude laptops at Technezo include warranty?",
    a: "Yes, laptops include a 15-day warranty covering functional or technical faults, as stated on our Warranty page. You can also test the exact machine in the shop before paying.",
  },
];

export default function Page() {
  return (
    <BrandLanding
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      intro="Dell Latitude is the business laptop Karachi buys most in the used market — strong hinges and keyboards, easy spare parts, and performance that still feels quick years after companies replace them. Below are the Latitude models in our stock right now, with prices."
      brand="Dell"
      titleMatch="*Latitude*"
      familyName="Dell Latitude"
      faqs={faqs}
    >
      <h2>Why Buy a Used Dell Latitude?</h2>
      <p>
        Latitude laptops are built for office fleets, not shop shelves:
        metal-reinforced hinges, spill-resistant keyboards, proper cooling
        and batteries that are easy to replace. In Karachi that matters —
        chargers, keyboards, screens and batteries for common Latitude
        models are available in Saddar itself, so a repair years from now is
        straightforward. A clean 8th generation Core i5 Latitude with an SSD
        handles online classes, MS Office, accounting software and browsing
        smoothly, and 10th/11th generation models suit programming and
        heavier office work. Our{" "}
        <Link href="/guides/laptop-generations-explained">
          generations guide
        </Link>{" "}
        explains what each generation is good for.
      </p>
      <h2>Choosing the Right Latitude</h2>
      <ul>
        <li>
          <strong>Students and home use:</strong> 14-inch models with Core i5,
          8GB RAM and SSD — light to carry, quick to start.
        </li>
        <li>
          <strong>Office and shop work:</strong> a comfortable keyboard and
          clear screen matter more than a slightly newer processor.
        </li>
        <li>
          <strong>Programming and design:</strong> newer generation, 16GB
          RAM, and the largest SSD your budget allows.
        </li>
      </ul>
      <p>
        Compare with <Link href="/hp-elitebook-karachi">HP EliteBook</Link>{" "}
        and <Link href="/lenovo-thinkpad-karachi">Lenovo ThinkPad</Link>{" "}
        models too, and read our{" "}
        <Link href="/guides/used-laptop-buying-guide-karachi">
          used laptop buying guide
        </Link>{" "}
        before you visit our{" "}
        <Link href="/laptop-shop-saddar-karachi">Saddar shop</Link>.
      </p>
    </BrandLanding>
  );
}
