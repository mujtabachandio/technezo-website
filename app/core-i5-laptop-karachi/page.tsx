import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import BrandLanding from "../components/BrandLanding";

const PATH = "/core-i5-laptop-karachi";
const TITLE = "Core i5 Laptops in Karachi — Used Models & Prices";
const DESCRIPTION =
  "Used Intel Core i5 laptops in Karachi at Technezo, Saddar — Dell, HP and Lenovo models with live prices, test in person, 15-day warranty. WhatsApp 0333 2568818.";

export const metadata = pageMetadata(TITLE, DESCRIPTION, PATH);
export const revalidate = 3600;

const faqs = [
  {
    q: "What is the price of a used Core i5 laptop in Karachi?",
    a: "It depends on generation, RAM and SSD. The live list on this page shows current Core i5 models with prices, from older budget generations to 11th and 12th generation machines. Confirm availability and the final price on WhatsApp 0333 2568818 before visiting.",
  },
  {
    q: "Core i3, i5 or i7 — which should I buy?",
    a: "Core i3 suits basic classes, browsing and MS Office on a tight budget. Core i5 is the best value for most students and office users. Core i7 is worth it for programming, design and heavy multitasking. Generation matters too: a newer Core i5 often beats a much older Core i7 — see our generations guide.",
  },
  {
    q: "Which RAM type do these laptops have — DDR3, DDR4 or DDR5?",
    a: "Most used business laptops we sell use DDR4 RAM; older budget models may use DDR3, and the newest 12th generation models use DDR5. The exact RAM is written on each listing. For smooth daily work, 8GB is the minimum and 16GB is comfortable — RAM type matters less than capacity and having an SSD.",
  },
];

export default function Page() {
  return (
    <BrandLanding
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      intro="Core i5 is the processor most Karachi buyers should choose: fast enough for classes, office work and programming, without the Core i7 price. Below are Core i5 models in our stock right now, with prices."
      filter='processor match "*Core i5*"'
      params={{}}
      familyName="Core i5"
      faqs={faqs}
    >
      <h2>Choosing a Core i5 Generation</h2>
      <ul>
        <li>
          <strong>6th–7th generation:</strong> budget choice for classes, MS
          Office and browsing with 8GB RAM and an SSD.
        </li>
        <li>
          <strong>8th generation:</strong> the sweet spot — quad-core speed
          at a used price, good for programming students.
        </li>
        <li>
          <strong>10th–12th generation:</strong> near-new performance and
          battery life; 12th generation models may carry DDR5 RAM.
        </li>
      </ul>
      <p>
        Our{" "}
        <Link href="/guides/laptop-generations-explained">
          generations guide
        </Link>{" "}
        compares every generation from 1st to 14th, so you can see why
        generation matters as much as i3, i5 or i7.
      </p>
      <h2>Core i3 on a Tight Budget</h2>
      <p>
        If the budget is very tight, a Core i3 with an SSD still handles
        online classes and documents well, and costs less than any i5. We
        keep a small number of Core i3 models — ask on WhatsApp for current
        i3 stock, or stretch to the cheapest Core i5 below if you can; it
        will stay useful longer.
      </p>
      <p>
        Browse by family too:{" "}
        <Link href="/dell-latitude-karachi">Dell Latitude</Link>,{" "}
        <Link href="/hp-probook-karachi">HP ProBook</Link>,{" "}
        <Link href="/hp-elitebook-karachi">HP EliteBook</Link> and{" "}
        <Link href="/lenovo-thinkpad-karachi">Lenovo ThinkPad</Link>, then
        test your shortlist at our{" "}
        <Link href="/laptop-shop-saddar-karachi">Saddar shop</Link>.
      </p>
    </BrandLanding>
  );
}
