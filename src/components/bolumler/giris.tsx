import { metinler, sirket, type Dil } from "../../../content/metinler";
import { Cekirdek } from "@/components/cekirdek/cekirdek";
import { Button } from "@/components/ui/button";

export function Giris({ dil }: { dil: Dil }) {
  const m = metinler[dil];
  return (
    <section className="kap relative grid items-center gap-x-6 gap-y-10 py-14 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:py-8">
      <div className="relative z-10 lg:col-span-5">
        <p lang="tr" className="max-w-[44ch] font-mono text-xs leading-relaxed text-muted-foreground sm:text-[0.8125rem]">
          {sirket.unvan}
        </p>
        <h1 className="mt-6 font-display text-[clamp(2rem,1.1rem+5.2vw,3.5rem)] leading-[1.02] font-bold tracking-[-0.022em] uppercase lg:text-[clamp(2.75rem,4.5vw,4.25rem)]">
          {m.giris.baslik.map((satir, i) => (
            <span key={satir} className={`block ${i === 1 ? "yazi-gecis w-fit" : ""}`}>
              {satir}{" "}
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-pretty text-muted-foreground">{m.giris.aciklama}</p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Button asChild size="lg">
            <a href="#projeler">{m.giris.projeler}</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#iletisim">{m.giris.iletisim}</a>
          </Button>
        </div>
      </div>
      <div className="lg:col-span-7">
        <Cekirdek etiketler={{ yazilim: m.neYapiyoruz.yazilim.ad, donanim: m.neYapiyoruz.donanim.ad }} />
      </div>
    </section>
  );
}
