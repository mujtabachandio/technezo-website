import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import BrandLanding from "../components/BrandLanding";

const PATH = "/touch-screen-laptop-karachi";
const TITLE = "Touch Screen & 2-in-1 Laptops in Karachi — X360, Yoga, Detachable";
const DESCRIPTION =
  "Used touch screen, touch & 360 and detachable 2-in-1 laptops in Karachi at Technezo, Saddar — HP X360, Lenovo ThinkPad Yoga and more, with live prices. WhatsApp 0333 2568818.";

export const metadata = pageMetadata(TITLE, DESCRIPTION, PATH);
export const revalidate = 3600;

const faqs = [
  {
    q: "Which touch screen laptops do you have in Karachi?",
    a: "Current touch models are listed on this page from live stock — they include HP EliteBook X360 convertibles, Lenovo ThinkPad Yoga models and detachable 2-in-1 laptops when available. Confirm the exact model on WhatsApp 0333 2568818 before visiting our Saddar shop.",
  },
  {
    q: "What is the difference between touch, 360 and detachable laptops?",
    a: "A touch laptop has a touchscreen on a normal hinge. A touch & 360 (convertible) laptop folds the screen all the way back into tablet mode — HP X360 and Lenovo Yoga are the common examples. A detachable laptop's screen separates completely from the keyboard. All three suit notes, presentations and reading; a normal laptop is still better value if you only type.",
  },
  {
    q: "Are touch screen laptops good for students?",
    a: "Yes, especially 12.5-inch and 13.3-inch models that are light to carry and fold for reading or online classes. Test the touch response and hinge in the shop before paying — every laptop includes a 15-day warranty for functional faults.",
  },
];

export default function Page() {
  return (
    <BrandLanding
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      intro="Customers ask us for touch screen laptops, touch & 360 convertibles and detachable 2-in-1 models every week. Below are the touch models in our stock right now — HP X360, Lenovo ThinkPad Yoga and detachable laptops included — with prices."
      filter='title match "*Touch*" || title match "*X360*" || title match "*Yoga*" || title match "*Detachable*"'
      params={{}}
      familyName="Touch Screen & 2-in-1"
      faqs={faqs}
    >
      <h2>HP X360 2-in-1 Laptops</h2>
      <p>
        HP EliteBook X360 models fold 360 degrees into tablet mode and are
        among the best-built convertibles in the used market — metal body,
        bright touch display and proper business keyboards. They suit
        students who read and annotate, and professionals who present to
        clients.
      </p>
      <h2>Lenovo ThinkPad Yoga</h2>
      <p>
        ThinkPad Yoga models bring the famous ThinkPad keyboard to a
        fold-back touch design. Stock is smaller than X360, so if a Yoga is
        listed below, confirm it quickly on WhatsApp. See also our{" "}
        <Link href="/lenovo-thinkpad-karachi">ThinkPad page</Link> for
        regular models, including the slim ThinkPad X1 Carbon when it is in
        stock.
      </p>
      <h2>Detachable Laptops</h2>
      <p>
        Detachable 2-in-1 laptops separate the screen from the keyboard —
        the lightest option for reading, classes and travel, usually in a
        12.5-inch size. Battery and keyboard-connector condition matter
        most on these, so test both in the shop.
      </p>
      <p>
        Prefer a bigger, sharper screen instead? See our{" "}
        <Link href="/full-hd-laptop-karachi">Full HD laptops</Link> page, or
        read the{" "}
        <Link href="/guides/used-laptop-buying-guide-karachi">
          used laptop buying guide
        </Link>{" "}
        before visiting our{" "}
        <Link href="/laptop-shop-saddar-karachi">Saddar shop</Link>.
      </p>
    </BrandLanding>
  );
}
