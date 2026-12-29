import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "New Arrival Laptops in Karachi",
  "Latest laptop arrivals at Technezo, Regal Trade Square, Saddar, Karachi. New Dell, HP and Lenovo models with prices — WhatsApp 0333 2568818 for stock.",
  "/new-arrivals"
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
