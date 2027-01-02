// Helpful buying content + FAQ for the homepage (SEO phase 2).
// Facts used here are already published on the site: shop address,
// WhatsApp number, and the 15-day warranty on /warranty. Anything
// not published (timings, delivery charges) is phrased as
// "confirm on WhatsApp" instead of being invented.

const faqs = [
  {
    q: "Where is Technezo located in Karachi?",
    a: "Our shop is at Shop #G38, Regal Trade Square, Regal Chowk, near Skin Hospital, Saddar, Karachi. Regal Chowk is Karachi's well-known computer market, so you can visit the shop, see the laptop in person and check it before you buy.",
  },
  {
    q: "Which laptop brands and generations do you stock?",
    a: "We mainly stock business-class used laptops from Dell, HP and Lenovo — models like Dell Latitude, HP EliteBook and ProBook, and Lenovo ThinkPad. Generations range from older budget machines to newer 8th generation and above Core i5 and i7 models. Stock changes often, so message us on WhatsApp 0333 2568818 with the model or generation you want and we will confirm what is available.",
  },
  {
    q: "What should I check before buying a used laptop?",
    a: "Check battery backup, screen (no lines, spots or flicker), every keyboard key, touchpad, Wi-Fi, speakers, webcam and charging port. Also confirm the RAM and SSD size match what was quoted, and that Windows activates properly. At our Saddar shop you can test all of this on the actual machine before paying.",
  },
  {
    q: "Do your laptops come with a warranty?",
    a: "Yes. As stated on our Warranty page, laptops include a 15-day warranty covering functional or technical faults. Physical damage and issues caused by misuse are not covered. Keep your purchase receipt safe, as it is needed for any warranty claim.",
  },
  {
    q: "Can I confirm price and stock before visiting?",
    a: "Yes, and we recommend it. Prices on the website are updated from our stock list, but a model can sell the same day. Send the model name or its page link on WhatsApp 0333 2568818 and we will confirm current availability and the final price before you travel to Saddar.",
  },
  {
    q: "Do you deliver outside Karachi?",
    a: "Our Policies page mentions in-store pickup and nationwide shipping options. Delivery charges and timing depend on your city, so confirm the exact details on WhatsApp before ordering — we will not quote a delivery time we cannot keep.",
  },
  {
    q: "Which generation laptop should a student buy?",
    a: "For online classes, MS Office and browsing, a Core i5 from the 6th to 8th generation with 8GB RAM and an SSD is usually enough and keeps the budget low. For programming, design work or heavier multitasking, look at 8th generation or newer with 16GB RAM. Tell us your course and budget on WhatsApp and we will suggest suitable models from current stock.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function SeoContent() {
  return (
    <section className="bg-white py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="sr-only">Used Laptops in Karachi — Technezo</h1>
          <h2 className="text-3xl font-bold text-gray-900 mb-5">
            Buying a Used Laptop in Karachi — What to Know First
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Karachi has no shortage of laptop shops, but buying a used
              laptop well means knowing what you are actually getting.
              Technezo is a laptop shop at Shop #G38, Regal Trade Square,
              Saddar — in the middle of Regal Chowk, the city&apos;s main
              computer market. We deal in business-class used laptops from
              Dell, HP and Lenovo: the Latitude, EliteBook, ProBook and
              ThinkPad families that companies buy in bulk, use for a few
              years, and then replace. These machines are built stronger
              than typical home laptops, spare parts are easy to find in
              Karachi, and a good unit gives years of reliable service at a
              fraction of the price of a new one.
            </p>
            <p>
              The first thing to understand is the processor generation.
              Intel&apos;s Core i3, i5 and i7 chips improve every generation,
              so an 8th generation Core i5 is noticeably faster than a 4th
              generation Core i7 for everyday work, and it also handles
              modern Windows and browsers more smoothly. For students and
              office work — online classes, MS Office, browsing and
              accounting software — a 6th to 8th generation Core i5 with
              8GB RAM and an SSD is usually the sweet spot. If you program,
              edit photos, or keep many heavy tabs and apps open, step up
              to 16GB RAM and a newer generation. Whatever you choose, an
              SSD matters more than a slightly faster processor: it is the
              single biggest difference in how quick a used laptop feels.
            </p>
            <p>
              Before paying for any used laptop, check it properly. Battery
              backup should be tested unplugged, not assumed. The screen
              should have no lines, white spots or flicker at full
              brightness. Press every keyboard key, test the touchpad,
              Wi-Fi, speakers, webcam, USB ports and the charging pin, and
              confirm the RAM and storage in Windows settings match what
              was quoted. At our Saddar shop you can do all of this on the
              exact machine you are buying, and our laptops include a
              15-day warranty for functional faults, as explained on our
              Warranty page.
            </p>
            <p>
              Stock in the used market changes daily, so the smartest way
              to shop is to shortlist two or three models on this website,
              then message us on WhatsApp at 0333 2568818 to confirm
              availability and the current price before you travel. If you
              are not sure which model fits your budget or your work, tell
              us what you will use it for and we will suggest options from
              the stock we actually have — no pressure, and no prices
              invented just to get you to the shop.
            </p>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-5">
            Laptop Buying Guides
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>
              <a href="/guides/best-laptop-shop-in-karachi" className="text-red-600 font-medium hover:underline">
                How to Choose the Best Laptop Shop in Karachi
              </a>
            </li>
            <li>
              <a href="/guides/used-laptop-buying-guide-karachi" className="text-red-600 font-medium hover:underline">
                Used Laptop Buying Guide for Karachi
              </a>
            </li>
            <li>
              <a href="/guides/laptop-generations-explained" className="text-red-600 font-medium hover:underline">
                Laptop Generations Explained: 6th vs 8th vs 10th vs 11th Gen
              </a>
            </li>
            <li>
              <a href="/guides/best-used-laptops-under-50000-karachi" className="text-red-600 font-medium hover:underline">
                Best Used Laptops Under Rs 50,000 in Karachi
              </a>
            </li>
          </ul>
          <p className="mt-6 text-gray-700 leading-relaxed">
            Looking for a specific family? Browse{" "}
            <a href="/dell-latitude-karachi" className="text-red-600 font-medium hover:underline">
              Dell Latitude
            </a>
            ,{" "}
            <a href="/hp-elitebook-karachi" className="text-red-600 font-medium hover:underline">
              HP EliteBook
            </a>{" "}
            and{" "}
            <a href="/lenovo-thinkpad-karachi" className="text-red-600 font-medium hover:underline">
              Lenovo ThinkPad
            </a>{" "}
            models in Karachi. You can also browse by what customers ask
            for most:{" "}
            <a href="/hp-probook-karachi" className="text-red-600 font-medium hover:underline">
              HP ProBook
            </a>
            ,{" "}
            <a href="/touch-screen-laptop-karachi" className="text-red-600 font-medium hover:underline">
              touch screen &amp; 2-in-1 laptops
            </a>
            ,{" "}
            <a href="/workstation-graphic-card-laptop-karachi" className="text-red-600 font-medium hover:underline">
              graphic card &amp; workstation laptops
            </a>
            ,{" "}
            <a href="/core-i5-laptop-karachi" className="text-red-600 font-medium hover:underline">
              Core i5 laptops
            </a>
            ,{" "}
            <a href="/core-i7-laptop-karachi" className="text-red-600 font-medium hover:underline">
              Core i7 laptops
            </a>{" "}
            and{" "}
            <a href="/full-hd-laptop-karachi" className="text-red-600 font-medium hover:underline">
              Full HD laptops
            </a>
            , or plan your visit to our{" "}
            <a href="/laptop-shop-saddar-karachi" className="text-red-600 font-medium hover:underline">
              laptop shop in Saddar
            </a>
            .
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-5">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {faqs.map((f) => (
              <details key={f.q} className="py-4 group">
                <summary className="cursor-pointer font-semibold text-gray-900 list-none flex items-center justify-between gap-4">
                  {f.q}
                  <span className="text-red-600 font-bold group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-gray-700 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
