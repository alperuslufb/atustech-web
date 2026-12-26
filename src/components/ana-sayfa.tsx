import type { Dil } from "../../content/metinler";
import { Giris } from "@/components/bolumler/giris";
import { Hakkimizda } from "@/components/bolumler/hakkimizda";
import { Iletisim } from "@/components/bolumler/iletisim";
import { NeYapiyoruz } from "@/components/bolumler/ne-yapiyoruz";
import { Projeler } from "@/components/bolumler/projeler";
import { SinyalHatti } from "@/components/sinyal-hatti";
import { projeleriOku } from "@/lib/projeler";
import { sirketKaydi } from "@/lib/seo";

export function AnaSayfa({ dil }: { dil: Dil }) {
  return (
    <div className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sirketKaydi) }} />
      <SinyalHatti />
      <Giris dil={dil} />
      <NeYapiyoruz dil={dil} />
      <Projeler dil={dil} projeler={projeleriOku()} />
      <Hakkimizda dil={dil} />
      <Iletisim dil={dil} />
    </div>
  );
}
