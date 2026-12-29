import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Our Policies",
  "Technezo policies on warranty, returns, shipping and payments for laptop purchases in Karachi. WhatsApp 0333 2568818 if you have a question.",
  "/policies"
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
