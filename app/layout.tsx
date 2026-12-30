import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION } from "@/lib/seo";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: { google: "K3r5IMERDRNWEM8zghl61RHqaOiw6a6S1BF2CeiT2u8" },
  title: {
    default: "Technezo — Used Laptops in Karachi | Dell, HP, Lenovo",
    template: "%s | Technezo",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "used laptops Karachi",
    "laptop shop Saddar Karachi",
    "Dell laptop Karachi",
    "HP laptop Karachi",
    "Lenovo laptop Karachi",
    "Technezo",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    title: "Technezo — Used Laptops in Karachi | Dell, HP, Lenovo",
    description: DEFAULT_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    locale: "en_PK",
    type: "website",
    images: [{ url: "/main-logo.jpg", alt: "Technezo — used laptops in Karachi" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technezo — Used Laptops in Karachi | Dell, HP, Lenovo",
    description: DEFAULT_DESCRIPTION,
    images: ["/main-logo.jpg"],
  },
  icons: {
    icon: '/web-logo.png',
    shortcut: '/web-logo.png',
    apple: '/web-logo.png',
  },
};

// LocalBusiness structured data so Google can show the shop in local /
// Maps-style results. Only facts already published on the site are used;
// opening hours are from the verified Google Business Profile listing.
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ComputerStore",
  name: "Technezo",
  url: SITE_URL,
  logo: `${SITE_URL}/main-logo.jpg`,
  image: `${SITE_URL}/main-logo.jpg`,
  telephone: "+92 333 2568818",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Shop #G38, Regal Trade Square, Regal Chowk, Near Skin Hospital",
    addressLocality: "Karachi",
    addressRegion: "Sindh",
    addressCountry: "PK",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 24.860856,
    longitude: 67.0243043,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Saturday"],
      opens: "12:30",
      closes: "21:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday"],
      opens: "14:30",
      closes: "21:30",
    },
  ],
  sameAs: [
    "https://www.instagram.com/technezo_/",
    "https://www.facebook.com/profile.php?id=100092973579912",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        {children}

        {/* WhatsApp Widget Embed */}
        <script
          async
          src="https://d2mpatx37cqexb.cloudfront.net/delightchat-whatsapp-widget/embeds/embed.min.js"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              var wa_btnSetting = {
                btnColor: "#16BE45",
                ctaText: "WhatsApp Us",
                cornerRadius: 40,
                marginBottom: 20,
                marginLeft: 20,
                marginRight: 20,
                btnPosition: "right",
                whatsAppNumber: "03332568818",
                welcomeMessage: "Hello, welcome\\nYour Tech. Your Zone. Technezo.\\n\\n",
                zIndex: 999999,
                btnColorScheme: "light"
              };
              var wa_widgetSetting = {
                title: "TECHNEZO",
                subTitle: "Your Tech. Your Zone. Technezo.",
                headerBackgroundColor: "#16BE45",
                headerColorScheme: "light",
                greetingText: "Hi there! \\nHow can I help you?",
                ctaText: "Start Chat",
                btnColor: "#16BE45",
                cornerRadius: 40,
                welcomeMessage: "Hello",
                btnColorScheme: "light",
                brandImage: "/main-logo.jpg",
                darkHeaderColorScheme: {
                  title: "#333333",
                  subTitle: "#4F4F4F"
                }
              };
              window.onload = () => {
                if (typeof _waEmbed === "function") {
                  _waEmbed(wa_btnSetting, wa_widgetSetting);
                }
              };
            `,
          }}
        />
      </body>
    </html>
  );
}
