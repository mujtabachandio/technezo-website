import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import BrandLanding from "../components/BrandLanding";

const PATH = "/lenovo-thinkpad-karachi";
const TITLE = "Lenovo ThinkPad Laptops in Karachi — Used Models & Prices";
const DESCRIPTION =
  "Used Lenovo ThinkPad laptops in Karachi at Technezo, Saddar. Live models and prices, test in person at Regal Chowk, 15-day warranty. WhatsApp 0333 2568818.";

export const metadata = pageMetadata(TITLE, DESCRIPTION, PATH);
export const revalidate = 3600;

const faqs = [
  {
    q: "Where can I buy a used Lenovo ThinkPad in Karachi?",
    a: "At Technezo, Shop #G38, Regal Trade Square, Regal Chowk, near Skin Hospital, Saddar, Karachi. Current ThinkPad models are listed on this page from live stock; confirm availability on WhatsApp 0333 2568818 before visiting.",
  },
  {
    q: "Which ThinkPad is best for programming?",
    a: "Look for a newer generation Core i5 or i7 with 16GB RAM and an SSD — T-series models are the usual recommendation. Tell us your budget and the tools you use on WhatsApp 0333 2568818 and we will suggest from current stock.",
  },
  {
    q: "Do Lenovo ThinkPad laptops at Technezo include warranty?",
    a: "Yes, laptops include a 15-day warranty covering functional or technical faults, as stated on our Warranty page. You can also test the exact machine in the shop before paying.",
  },
];

export default function Page() {
  return (
    <BrandLanding
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      intro="Lenovo ThinkPad has a loyal following for one reason: the keyboard. Add strong hinges, easy upgrades and business-grade durability, and a used ThinkPad is one of the smartest buys in Karachi — especially for students and programmers who type all day. Below are the ThinkPad models in our stock right now, with prices."
      brand="Lenovo"
      titleMatch="*Thinkpad*"
      familyName="Lenovo ThinkPad"
      faqs={faqs}
    >
      <h2>Why Buy a Used Lenovo ThinkPad?</h2>
      <p>
        ThinkPads are built to survive years of office use: reinforced
        hinges, spill-resistant keyboards with real key travel, and parts
        that are simple to replace or upgrade. Many models let you add RAM
        or a bigger SSD later, so a sensible machine today can grow with
        your work. For classes, writing and office tasks, a Core i5
        ThinkPad with 8GB RAM and an SSD is plenty; for programming, step
        up to 16GB RAM and a newer generation. Our{" "}
        <Link href="/guides/laptop-generations-explained">
          generations guide
        </Link>{" "}
        explains what to expect from each generation.
      </p>
      <h2>Choosing the Right ThinkPad</h2>
      <ul>
        <li>
          <strong>Students and writers:</strong> keyboard comfort and
          battery backup first; 14-inch models balance size and weight.
        </li>
        <li>
          <strong>Programmers:</strong> 16GB RAM, SSD, and the newest
          generation your budget reaches.
        </li>
        <li>
          <strong>Touch and 360 models:</strong> useful for presentations
          and note-taking — test the hinge and touch carefully in person.
        </li>
      </ul>
      <p>
        Compare with <Link href="/dell-latitude-karachi">Dell Latitude</Link>{" "}
        and <Link href="/hp-elitebook-karachi">HP EliteBook</Link> models,
        and read our{" "}
        <Link href="/guides/used-laptop-buying-guide-karachi">
          used laptop buying guide
        </Link>{" "}
        before you visit our{" "}
        <Link href="/laptop-shop-saddar-karachi">Saddar shop</Link>.
      </p>
    </BrandLanding>
  );
}
