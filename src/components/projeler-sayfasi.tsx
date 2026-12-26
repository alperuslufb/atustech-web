import type { Dil } from "../../content/metinler";
import { Projeler } from "@/components/bolumler/projeler";
import { SinyalHatti } from "@/components/sinyal-hatti";
import { projeleriOku } from "@/lib/projeler";

export function ProjelerSayfasi({ dil }: { dil: Dil }) {
  return (
    <div className="relative">
      <SinyalHatti />
      <span data-sinyal="0,90" aria-hidden className="absolute top-0 left-[88%]" />
      <Projeler dil={dil} projeler={projeleriOku()} sayfa />
    </div>
  );
}
