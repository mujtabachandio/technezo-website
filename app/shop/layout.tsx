import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Used Laptops for Sale in Karachi",
  "Used Dell, HP and Lenovo laptops in Karachi at Technezo, Saddar. Check model, generation and price, then WhatsApp 0333 2568818 to confirm stock.",
  "/shop"
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
