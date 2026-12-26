import type { Dil } from "../../content/metinler";
import { Iletisim } from "@/components/bolumler/iletisim";
import { SinyalHatti } from "@/components/sinyal-hatti";

export function IletisimSayfasi({ dil }: { dil: Dil }) {
  return (
    <div className="relative">
      <SinyalHatti />
      <span data-sinyal="0,120" aria-hidden className="absolute top-0 left-[88%]" />
      <Iletisim dil={dil} sayfa />
    </div>
  );
}
