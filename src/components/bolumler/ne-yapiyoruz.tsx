import { metinler, type Dil } from "../../../content/metinler";
import { DonanimCizimi, YazilimCizimi } from "@/components/cizim/alanlar";

export function NeYapiyoruz({ dil }: { dil: Dil }) {
  const m = metinler[dil].neYapiyoruz;
  const alanlar = [
    { id: "yazilim", ...m.yazilim, cizim: <YazilimCizimi mobil={m.mobil} /> },
    { id: "donanim", ...m.donanim, cizim: <DonanimCizimi /> },
  ];
  return (
    <section id="ne-yapiyoruz" className="kap relative py-20 lg:py-28">
      <h2 className="bolum-basligi">{m.baslik}</h2>
      <div className="relative mt-10 lg:mt-14">
        <span data-sinyal="0,120" aria-hidden className="absolute top-0 left-1/2" />
        <span data-sinyal="0,120" aria-hidden className="absolute bottom-0 left-1/2" />
        <div className="relative grid overflow-hidden rounded-2xl border bg-surface md:grid-cols-2">
          {alanlar.map(({ id, ad, metin, cizim }) => (
            <article
              key={id}
              id={id}
              className="group relative scroll-mt-28 transition-colors duration-300 not-first:border-t hover:bg-chip/60 md:not-first:border-t-0 md:not-first:border-l"
            >
              {cizim}
              <div className="px-6 pb-8 sm:px-8 sm:pb-10">
                <h3 className="font-display text-2xl font-semibold sm:text-3xl">{ad}</h3>
                <p className="mt-3 max-w-[46ch] leading-relaxed text-pretty text-muted-foreground">{metin}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
