import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "About Us — Laptop Shop in Saddar, Karachi",
  "Technezo is a laptop shop at Shop #G38, Regal Trade Square, Saddar, Karachi, selling used Dell, HP and Lenovo laptops. WhatsApp 0333 2568818.",
  "/about"
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
