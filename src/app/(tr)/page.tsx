import { sayfaBilgisi } from "@/lib/seo";
import { AnaSayfa } from "@/components/ana-sayfa";

export const metadata = sayfaBilgisi("tr", "anaSayfa");

export default function Page() {
  return <AnaSayfa dil="tr" />;
}
