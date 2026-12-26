import { metinler, sirket, type Dil } from "../../../content/metinler";
import { Birlesme } from "@/components/cizim/birlesme";
import { Kopyala } from "@/components/kopyala";
import { Button } from "@/components/ui/button";

function Satir({ etiket, children }: { etiket: string; children: React.ReactNode }) {
  return (
    <div className="border-t py-6">
      <dt className="text-sm font-semibold text-muted-foreground">{etiket}</dt>
      <dd className="mt-2">{children}</dd>
    </div>
  );
}

/** Ana sayfada bölüm, /iletisim sayfasında sayfanın kendisi ("sayfa"). */
export function Iletisim({ dil, sayfa = false }: { dil: Dil; sayfa?: boolean }) {
  const Baslik = sayfa ? "h1" : "h2";
  const m = metinler[dil].iletisim;
  const eposta: string = sirket.eposta;
  return (
    <section id="iletisim" className="kap relative grid items-center gap-12 py-20 lg:grid-cols-12 lg:py-28">
      <div className="lg:col-span-5">
        <Baslik className="bolum-basligi">{m.baslik}</Baslik>
        <dl className="mt-10">
          {eposta && (
            <Satir etiket={m.eposta}>
              <p className="text-xl font-medium break-all select-all sm:text-2xl">{eposta}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button asChild size="sm">
                  <a href={`mailto:${eposta}`}>{m.epostaYaz}</a>
                </Button>
                <Kopyala deger={eposta} etiket={m.kopyala} tamam={m.kopyalandi} />
              </div>
            </Satir>
          )}
          <Satir etiket={m.adres}>
            <address className="text-lg leading-relaxed not-italic" lang="tr">
              {sirket.adres.map((s) => (
                <span key={s} className="block">{s}</span>
              ))}
            </address>
          </Satir>
          <Satir etiket={m.kep}>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <p className="text-lg break-all select-all">{sirket.kep}</p>
              <Kopyala deger={sirket.kep} etiket={m.kopyala} tamam={m.kopyalandi} />
            </div>
            <p className="mt-2 text-muted-foreground">{m.kepNotu}</p>
          </Satir>
        </dl>
      </div>
      <div className="relative overflow-hidden lg:col-span-7 lg:overflow-visible">
        <Birlesme className="max-lg:mx-auto max-lg:max-w-xl" />
        <span data-sinyal="-60,110" aria-hidden className="absolute top-[24%] left-[48%] max-lg:hidden" />
      </div>
    </section>
  );
}
