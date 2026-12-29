import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Your Cart",
  "Technezo laptop shop, Saddar, Karachi.",
  "/cart",
  { noIndex: true }
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
