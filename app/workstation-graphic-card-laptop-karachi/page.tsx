import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import BrandLanding from "../components/BrandLanding";

const PATH = "/workstation-graphic-card-laptop-karachi";
const TITLE = "Graphic Card & Workstation Laptops in Karachi — ZBook, Precision";
const DESCRIPTION =
  "Used dedicated graphic card and workstation laptops in Karachi at Technezo, Saddar — HP ZBook, Dell Precision and HQ processor models for graphic designing. WhatsApp 0333 2568818.";

export const metadata = pageMetadata(TITLE, DESCRIPTION, PATH);
export const revalidate = 3600;

const faqs = [
  {
    q: "Do you have HP ZBook or Dell Precision laptops in Karachi?",
    a: "ZBook and Precision are workstation models that arrive in small numbers and sell fast, so they are not always in stock. The list below shows current dedicated graphic card and HQ processor models from live stock. Message us on WhatsApp 0333 2568818 and we will tell you honestly what workstation stock we actually have today.",
  },
  {
    q: "Which laptop is best for graphic designing?",
    a: "For Photoshop, Illustrator and light video work, look for a Core i7 (ideally an H or HQ processor), 16GB RAM, an SSD and a dedicated graphic card. A Full HD screen also matters for design work. Tell us your software on WhatsApp and we will suggest from current stock instead of overselling.",
  },
  {
    q: "Are these gaming laptops?",
    a: "Honestly, most used business and workstation laptops are not gaming laptops. A dedicated graphic card helps with design software and older or lighter games, but serious gaming needs a proper gaming GPU, which is rare and expensive in the used market. We will not label a workstation as a gaming laptop just to sell it — ask us what a specific model can actually run.",
  },
  {
    q: "Dedicated vs builtin graphic card — what is the difference?",
    a: "A builtin (integrated) graphic card shares system RAM and is fine for office work, classes and browsing — most laptops we sell have builtin graphics. A dedicated graphic card has its own memory and is better for graphic designing, 3D and video editing. Dedicated models cost more and are fewer, so confirm availability first.",
  },
];

export default function Page() {
  return (
    <BrandLanding
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      intro="For graphic designing, video editing and heavy software, customers ask for a dedicated graphic card, an H or HQ processor, and workstation models like HP ZBook and Dell Precision. Below are the graphic card and HQ models in our stock right now, with prices."
      filter='gpu match "*Dedicated*" || processor match "*HQ*" || title match "*ZBook*" || title match "*Precision*"'
      params={{}}
      familyName="Graphic Card & Workstation"
      faqs={faqs}
    >
      <h2>HP ZBook and Dell Precision Workstations</h2>
      <p>
        HP ZBook and Dell Precision are mobile workstations: stronger
        cooling, H/HQ processors that sustain full speed, dedicated
        graphics and room for more RAM than a normal business laptop. They
        are the right used buy for graphic designers, video editors and
        engineers — when they are in stock. Because numbers are small, the
        live list below is the honest picture; WhatsApp us for the latest
        workstation arrivals.
      </p>
      <h2>H and HQ Processor Laptops</h2>
      <p>
        The H and HQ suffix means a high-performance processor that keeps
        its speed under long, heavy work, unlike the U-series chips in slim
        laptops that slow down to save battery. For rendering, compiling
        and design software, an HQ Core i7 with 16GB RAM beats a newer
        slim laptop on sustained work. Our{" "}
        <Link href="/core-i7-laptop-karachi">Core i7 page</Link> lists
        current i7 stock.
      </p>
      <h2>Gaming Laptop — An Honest Answer</h2>
      <p>
        We do not stock proper gaming laptops regularly, and we will not
        call a business laptop a gaming laptop. A dedicated graphic card
        model below can handle design work and lighter games; for heavy
        gaming, ask us directly and we will tell you what is realistic in
        your budget. Dell XPS models, when they arrive, are also listed
        through our shop — they are premium slim laptops, not gaming
        machines either.
      </p>
      <p>
        Most customers are better served by a strong{" "}
        <Link href="/core-i5-laptop-karachi">Core i5</Link> or{" "}
        <Link href="/full-hd-laptop-karachi">Full HD laptop</Link> — compare
        before you spend extra, and test any machine in person at our{" "}
        <Link href="/laptop-shop-saddar-karachi">Saddar shop</Link>.
      </p>
    </BrandLanding>
  );
}
