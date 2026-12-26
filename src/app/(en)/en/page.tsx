import { sayfaBilgisi } from "@/lib/seo";
import { AnaSayfa } from "@/components/ana-sayfa";

export const metadata = sayfaBilgisi("en", "anaSayfa");

export default function Page() {
  return <AnaSayfa dil="en" />;
}
