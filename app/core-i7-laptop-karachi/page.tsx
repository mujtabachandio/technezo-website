import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import BrandLanding from "../components/BrandLanding";

const PATH = "/core-i7-laptop-karachi";
const TITLE = "Core i7 Laptops in Karachi — Used Models & Prices";
const DESCRIPTION =
  "Used Intel Core i7 laptops in Karachi at Technezo, Saddar — Dell, HP and Lenovo models with live prices for programming and design. WhatsApp 0333 2568818.";

export const metadata = pageMetadata(TITLE, DESCRIPTION, PATH);
export const revalidate = 3600;

const faqs = [
  {
    q: "What is the price of a used Core i7 laptop in Karachi?",
    a: "Price depends on generation, RAM, SSD and screen. Current Core i7 models with prices are listed on this page from live stock. Confirm availability on WhatsApp 0333 2568818 before visiting our Saddar shop.",
  },
  {
    q: "Is Core i7 worth it over Core i5?",
    a: "For programming, graphic designing, video editing and heavy multitasking, yes — especially 8th generation or newer with 16GB RAM. For classes and office work, a Core i5 is better value. And remember generation: an 11th generation Core i5 can feel faster than a 6th generation Core i7.",
  },
  {
    q: "Do you have Core i9 laptops?",
    a: "Core i9 laptops are rare and expensive in the used market, and we do not keep them regularly. If none is listed, an HQ Core i7 workstation from our graphic card page gives most of the performance for far less money. Ask on WhatsApp for the honest current position.",
  },
];

export default function Page() {
  return (
    <BrandLanding
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      intro="Core i7 is the choice for programming, design and heavy multitasking. Below are the Core i7 laptops in our stock right now — Dell, HP and Lenovo — with prices."
      filter='processor match "*Core i7*"'
      params={{}}
      familyName="Core i7"
      faqs={faqs}
    >
      <h2>Which Core i7 Should You Buy?</h2>
      <ul>
        <li>
          <strong>8th generation i7, 16GB RAM:</strong> strong value for
          developers and designers on a budget.
        </li>
        <li>
          <strong>10th–12th generation i7:</strong> near-new speed, better
          battery, often a Full HD screen — see our{" "}
          <Link href="/full-hd-laptop-karachi">Full HD page</Link>.
        </li>
        <li>
          <strong>HQ Core i7:</strong> high-performance chip for sustained
          heavy work; see{" "}
          <Link href="/workstation-graphic-card-laptop-karachi">
            workstation and graphic card laptops
          </Link>
          .
        </li>
      </ul>
      <h2>Core i9 — Rare in Used Stock</h2>
      <p>
        Customers ask for Core i9, but in the used market it appears only
        in expensive gaming and workstation machines, so we rarely stock
        it. We would rather sell you a strong Core i7 that fits your budget
        than promise an i9 we do not have. Our{" "}
        <Link href="/guides/laptop-generations-explained">
          generations guide
        </Link>{" "}
        explains the full 1st to 14th generation range.
      </p>
      <p>
        Compare families:{" "}
        <Link href="/dell-latitude-karachi">Dell Latitude</Link>,{" "}
        <Link href="/hp-elitebook-karachi">HP EliteBook</Link>,{" "}
        <Link href="/lenovo-thinkpad-karachi">Lenovo ThinkPad</Link> — then
        test in person at our{" "}
        <Link href="/laptop-shop-saddar-karachi">Saddar shop</Link>.
      </p>
    </BrandLanding>
  );
}
