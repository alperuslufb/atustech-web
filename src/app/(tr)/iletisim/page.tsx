import { sayfaBilgisi } from "@/lib/seo";
import { IletisimSayfasi } from "@/components/iletisim-sayfasi";

export const metadata = sayfaBilgisi("tr", "iletisim");

export default function Page() {
  return <IletisimSayfasi dil="tr" />;
}
