import { metinler, type Dil } from "../../../content/metinler";

export function Hakkimizda({ dil }: { dil: Dil }) {
  const m = metinler[dil].hakkimizda;
  return (
    <section id="hakkimizda" className="kap relative grid gap-8 py-20 lg:grid-cols-12 lg:py-28">
      <h2 className="bolum-basligi lg:col-span-5">{m.baslik}</h2>
      <div className="lg:col-span-6 lg:col-start-6">
        <p className="font-display text-2xl leading-snug font-medium text-balance sm:text-[2rem]">{m.giris}</p>
        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-pretty text-muted-foreground">{m.metin}</p>
      </div>
      <span data-sinyal="0,160" aria-hidden className="absolute top-1/2 right-0" />
    </section>
  );
}
