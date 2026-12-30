import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import GuideShell, { articleJsonLd, faqJsonLd } from "../GuideShell";

const PATH = "/guides/used-laptop-buying-guide-karachi";
const TITLE = "Used Laptop Buying Guide for Karachi";
const DESCRIPTION =
  "How to buy a used laptop in Karachi: what to check, which generation and specs to choose, warranty, and where to test before you pay in Saddar.";

export const metadata = pageMetadata(TITLE, DESCRIPTION, PATH);

const faqs = [
  {
    q: "Where can I buy a used laptop in Karachi?",
    a: "Regal Chowk in Saddar is Karachi's main computer market. Technezo is at Shop #G38, Regal Trade Square, Regal Chowk, near Skin Hospital, Saddar, Karachi, where you can see and test the exact machine before buying.",
  },
  {
    q: "What warranty do used laptops at Technezo include?",
    a: "Laptops include a 15-day warranty covering functional or technical faults, as stated on our Warranty page. Physical damage and misuse are not covered, and you should keep your purchase receipt for any claim.",
  },
  {
    q: "How do I confirm a model is in stock before visiting?",
    a: "Shortlist models on our shop page, then message us on WhatsApp 0333 2568818 with the model name or page link. We will confirm current availability and the final price before you travel to Saddar.",
  },
];

export default function Page() {
  return (
    <GuideShell
      title={TITLE}
      intro="Karachi has no shortage of laptop shops, but a used laptop is only a good deal if you know exactly what you are getting. This guide walks through the checks that matter, the specs worth paying for, and how to buy with confidence in Saddar's computer market."
      jsonLd={[articleJsonLd(TITLE, DESCRIPTION, PATH), faqJsonLd(faqs)]}
    >
      <h2>Start With What You Will Actually Do</h2>
      <p>
        The right used laptop depends on your work, not on the biggest number
        on the sticker. For online classes, MS Office, browsing and accounting
        software, a Core i5 with 8GB RAM and an SSD is comfortable and keeps
        the budget low. Programming, photo editing, or keeping many heavy
        browser tabs and apps open at once calls for 16GB RAM and a newer
        processor generation. Students often overspend on the processor and
        underspend on storage — in daily use, an SSD makes a used laptop feel
        fast more than any other single part, because Windows, apps and files
        all load from it.
      </p>
      <p>
        Business-class machines are the sweet spot of the used market. Dell
        Latitude, HP EliteBook and ProBook, and Lenovo ThinkPad laptops were
        built for companies, so hinges, keyboards and cooling are stronger
        than typical home models, and spare parts and chargers are easy to
        find in Karachi. That is why our{" "}
        <Link href="/shop">shop page</Link> focuses on these families.
      </p>

      <h2>Understand Processor Generations Before You Compare Prices</h2>
      <p>
        Intel improves its Core i3, i5 and i7 chips every generation, so the
        generation matters as much as the i-number. An 8th generation Core i5
        is noticeably faster than a 4th generation Core i7 for everyday work
        and handles modern Windows and browsers more smoothly. If two laptops
        cost the same, prefer the newer generation with an SSD over an older
        generation with a bigger hard drive. Our{" "}
        <Link href="/guides/laptop-generations-explained">
          laptop generations guide
        </Link>{" "}
        explains what 6th, 8th, 10th and 11th generation chips are good for,
        and our{" "}
        <Link href="/guides/best-used-laptops-under-50000-karachi">
          under Rs 50,000 guide
        </Link>{" "}
        shows what that budget buys from current stock.
      </p>

      <h2>The Checks That Matter on the Actual Machine</h2>
      <p>
        Never judge a used laptop from photos alone. At the shop, test the
        exact unit you will take home:
      </p>
      <ul>
        <li>
          <strong>Battery:</strong> unplug the charger and use the laptop for
          several minutes. Backup should be tested, not assumed from a
          percentage reading.
        </li>
        <li>
          <strong>Screen:</strong> at full brightness, look for lines, white
          spots, flicker or a dim corner on a plain white and a plain black
          background.
        </li>
        <li>
          <strong>Keyboard and touchpad:</strong> press every key, including
          the spacebar edges, and check the touchpad clicks and scrolling.
        </li>
        <li>
          <strong>Connectivity:</strong> connect to Wi-Fi, play sound through
          the speakers, open the webcam, and plug something into each USB
          port and the charging pin.
        </li>
        <li>
          <strong>Specs match the quote:</strong> open Windows settings and
          confirm the RAM and SSD size are what was quoted, and that Windows
          shows as activated.
        </li>
        <li>
          <strong>Body and hinges:</strong> open and close the lid slowly.
          Cracks near the hinges or a loose screen today become a repair bill
          later.
        </li>
      </ul>
      <p>
        A good shop expects these checks and gives you time to do them. If a
        seller rushes you or will not let you test unplugged, walk away —
        Regal Chowk has plenty of other shops.
      </p>

      <h2>Warranty: Get It in Writing</h2>
      <p>
        Even a carefully tested used laptop can develop a fault in the first
        days, so warranty terms matter as much as price. At Technezo, laptops
        include a <strong>15-day warranty</strong> covering functional or
        technical faults, as explained on our{" "}
        <Link href="/warranty">Warranty page</Link>. Physical damage and
        issues caused by misuse are not covered. Keep your purchase receipt
        safe — it is needed for any claim — and report a problem as soon as
        you notice it rather than waiting until the period ends.
      </p>

      <h2>Confirm Stock and Price Before You Travel</h2>
      <p>
        Used stock changes daily: a model listed in the morning can sell by
        the evening. The smart way to shop is to shortlist two or three models
        on this website, then message us on WhatsApp at 0333 2568818 with the
        model name or its page link. We will confirm whether it is still
        available and the final price before you travel to Saddar, so you do
        not waste a trip. If you are unsure which model fits your budget or
        your course, tell us what you will use it for and we will suggest
        options from the stock we actually have.
      </p>
      <p>
        Our shop is at Shop #G38, Regal Trade Square, Regal Chowk, near Skin
        Hospital, Saddar, Karachi — in the middle of the city's main computer
        market, so you can compare, test on the spot, and decide without
        pressure. Start with the <Link href="/shop">current laptops</Link>,
        then confirm on WhatsApp.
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
