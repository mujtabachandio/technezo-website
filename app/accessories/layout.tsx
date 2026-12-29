import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Laptop Accessories in Karachi",
  "Laptop accessories available at Technezo, Saddar, Karachi — chargers, bags and more. WhatsApp 0333 2568818 for current stock and prices.",
  "/accessories"
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
