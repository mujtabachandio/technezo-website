import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "SSD & Laptop Storage in Karachi",
  "SSD and laptop storage upgrades in Karachi at Technezo, Saddar. NVMe and SATA options — WhatsApp 0333 2568818 for current stock and prices.",
  "/storage"
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
