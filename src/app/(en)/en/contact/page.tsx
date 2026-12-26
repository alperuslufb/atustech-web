import { sayfaBilgisi } from "@/lib/seo";
import { IletisimSayfasi } from "@/components/iletisim-sayfasi";

export const metadata = sayfaBilgisi("en", "iletisim");

export default function Page() {
  return <IletisimSayfasi dil="en" />;
}
