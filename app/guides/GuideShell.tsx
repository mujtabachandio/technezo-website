// Shared shell for SEO guide pages (phase 3). Facts only: shop address,
// WhatsApp number and 15-day warranty are already published on the site.
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { SITE_URL, WHATSAPP_NUMBER, SHOP_ADDRESS } from "@/lib/seo";

export const GUIDES = [
  {
    href: "/guides/best-laptop-shop-in-karachi",
    title: "How to Choose the Best Laptop Shop in Karachi",
  },
  {
    href: "/guides/used-laptop-buying-guide-karachi",
    title: "Used Laptop Buying Guide for Karachi",
  },
  {
    href: "/guides/laptop-generations-explained",
    title: "Laptop Generations Explained: 6th vs 8th vs 10th vs 11th Gen",
  },
  {
    href: "/guides/best-used-laptops-under-50000-karachi",
    title: "Best Used Laptops Under Rs 50,000 in Karachi",
  },
];

export function articleJsonLd(
  title: string,
  description: string,
  path: string,
  sectionLabel = "Guides",
  sectionPath = "/guides/used-laptop-buying-guide-karachi"
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: title,
        description,
        mainEntityOfPage: `${SITE_URL}${path}`,
        author: { "@type": "Organization", name: "Technezo", url: SITE_URL },
        publisher: {
          "@type": "Organization",
          name: "Technezo",
          logo: { "@type": "ImageObject", url: `${SITE_URL}/main-logo.jpg` },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: sectionLabel,
            item: `${SITE_URL}${sectionPath}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: title,
            item: `${SITE_URL}${path}`,
          },
        ],
      },
    ],
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export default function GuideShell({
  title,
  intro,
  jsonLd,
  children,
  sectionLabel = "Guides",
  sectionHref = "/guides/used-laptop-buying-guide-karachi",
}: {
  title: string;
  intro: string;
  jsonLd: object[];
  children: React.ReactNode;
  sectionLabel?: string;
  sectionHref?: string;
}) {
  return (
    <>
      <Navbar />
      <main className="bg-white py-14">
        {jsonLd.map((ld, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
          />
        ))}
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-red-600">Home</Link>
            {" / "}
            <Link href={sectionHref} className="hover:text-red-600">
              {sectionLabel}
            </Link>
            {" / "}
            <span className="text-gray-700">{title}</span>
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
            {title}
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">{intro}</p>
          <div className="space-y-5 text-gray-700 leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-gray-900 [&_h2]:mt-10 [&_h2]:mb-3 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-gray-900 [&_h3]:mt-7 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_a]:text-red-600 [&_a]:font-medium [&_a:hover]:underline">
            {children}
          </div>

          <div className="mt-12 rounded-lg border border-gray-200 bg-gray-50 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Visit Technezo in Saddar, Karachi
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {SHOP_ADDRESS}. Browse current stock on our{" "}
              <Link href="/shop" className="text-red-600 font-medium hover:underline">
                shop page
              </Link>
              , then confirm availability and the final price on WhatsApp{" "}
              {WHATSAPP_NUMBER} before you travel — used stock changes daily.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">
            More Guides
          </h2>
          <ul className="space-y-2">
            {GUIDES.filter((g) => g.title !== title).map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="text-red-600 font-medium hover:underline">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
