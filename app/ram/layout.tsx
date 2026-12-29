import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Laptop RAM in Karachi",
  "Laptop RAM upgrades available in Karachi at Technezo, Saddar. DDR3 and DDR4 options — WhatsApp 0333 2568818 to check compatibility and price.",
  "/ram"
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
