import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Warranty & Return Policy",
  "Technezo warranty coverage and return policy for laptops bought from our Saddar, Karachi shop. WhatsApp 0333 2568818 for help with your purchase.",
  "/warranty"
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
