import { sayfaBilgisi } from "@/lib/seo";
import { ProjelerSayfasi } from "@/components/projeler-sayfasi";

export const metadata = sayfaBilgisi("en", "projeler");

export default function Page() {
  return <ProjelerSayfasi dil="en" />;
}
