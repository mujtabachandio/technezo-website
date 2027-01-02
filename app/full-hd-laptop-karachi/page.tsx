import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import BrandLanding from "../components/BrandLanding";

const PATH = "/full-hd-laptop-karachi";
const TITLE = "Full HD (FHD) Laptops in Karachi — 13.3, 14 & 15.6 Inch";
const DESCRIPTION =
  "Used Full HD / FHD display laptops in Karachi at Technezo, Saddar — 13.3, 14 and 15.6 inch models with live prices, test the screen in person. WhatsApp 0333 2568818.";

export const metadata = pageMetadata(TITLE, DESCRIPTION, PATH);
export const revalidate = 3600;

const faqs = [
  {
    q: "What does Full HD (FHD) display mean?",
    a: "Full HD means a 1920×1080 screen — sharper text and video than the older 1366×768 HD panels in many budget laptops. For reading, design and long study hours, FHD is the single upgrade you notice most. Every listing on this page is a Full HD model from live stock.",
  },
  {
    q: "Which display size should I buy — 12, 13.3, 14, 15.6 or 17 inch?",
    a: "12.5-inch and 13.3-inch laptops are lightest for travel and classes. 14-inch is the best all-round size and our most stocked. 15.6-inch gives a bigger screen and number pad for desk work. 17-inch laptops are rare, heavy and expensive in used stock — we do not keep them regularly, and a 15.6-inch Full HD model suits most buyers better.",
  },
  {
    q: "Do these laptops have builtin or dedicated graphics?",
    a: "Most Full HD business laptops have builtin (integrated) graphics, which is fine for office work, classes, browsing and video. If you need a dedicated graphic card for designing, see our workstation and graphic card page instead.",
  },
];

export default function Page() {
  return (
    <BrandLanding
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      intro="A Full HD (FHD) 1920×1080 display is the upgrade your eyes notice every day — sharper text, clearer video, easier long study sessions. Below are Full HD laptops in our stock right now, with prices."
      filter='resolution == "1920×1080"'
      params={{}}
      familyName="Full HD"
      faqs={faqs}
    >
      <h2>Display Sizes Explained</h2>
      <ul>
        <li>
          <strong>12.5-inch display:</strong> smallest and lightest; common
          in detachable and travel models — see{" "}
          <Link href="/touch-screen-laptop-karachi">
            touch &amp; 2-in-1 laptops
          </Link>
          .
        </li>
        <li>
          <strong>13.3-inch display:</strong> slim and portable, a favourite
          for students; many HP EliteBook and X360 models use this size.
        </li>
        <li>
          <strong>14-inch display:</strong> the Karachi standard — big
          enough to work on, light enough to carry, and our deepest stock.
        </li>
        <li>
          <strong>15.6-inch display:</strong> largest common size with a
          number pad; best for desk-based office and accounting work.
        </li>
        <li>
          <strong>17-inch display:</strong> rare in used stock and heavy to
          carry; ask on WhatsApp, but expect us to suggest 15.6-inch Full
          HD instead.
        </li>
      </ul>
      <h2>Builtin Graphic Card Is Enough for Most Buyers</h2>
      <p>
        Almost every laptop on this page uses a builtin (integrated)
        graphic card. That is genuinely enough for MS Office, online
        classes, browsing, accounting software and Full HD video — and it
        keeps price and battery life sensible. Only graphic designing, 3D
        and video editing justify paying more for a{" "}
        <Link href="/workstation-graphic-card-laptop-karachi">
          dedicated graphic card laptop
        </Link>
        .
      </p>
      <p>
        Pair the screen with the right processor:{" "}
        <Link href="/core-i5-laptop-karachi">Core i5</Link> for value,{" "}
        <Link href="/core-i7-laptop-karachi">Core i7</Link> for heavy work.
        Then test the actual screen in person at our{" "}
        <Link href="/laptop-shop-saddar-karachi">Saddar shop</Link> — check
        brightness, white spots and dead pixels before you pay.
      </p>
    </BrandLanding>
  );
}
