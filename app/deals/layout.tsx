import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Laptop Deals in Karachi",
  "Current laptop deals at Technezo, Saddar, Karachi. Discounted Dell, HP and Lenovo laptops — WhatsApp 0333 2568818 to confirm availability before visiting.",
  "/deals"
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
