import type { Metadata, Viewport } from "next";
import { Kabuk } from "@/components/kabuk";
import { SITE } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = { metadataBase: new URL(SITE) };

export const viewport: Viewport = { themeColor: "#080d17" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Kabuk dil="tr">{children}</Kabuk>;
}
