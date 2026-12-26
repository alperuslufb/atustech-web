import { sayfaBilgisi } from "@/lib/seo";
import { ProjelerSayfasi } from "@/components/projeler-sayfasi";

export const metadata = sayfaBilgisi("tr", "projeler");

export default function Page() {
  return <ProjelerSayfasi dil="tr" />;
}
