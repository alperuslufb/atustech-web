import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { metinler, type Dil } from "../../content/metinler";
import { Button } from "@/components/ui/button";
import { YOLLAR } from "@/lib/adres";
import { projeleriOku } from "@/lib/projeler";

export function ProjeSayfasi({ dil, slug }: { dil: Dil; slug: string }) {
  const proje = projeleriOku().find((p) => p.slug === slug);
  if (!proje) throw new Error(`Proje bulunamadı: ${slug}`);
  const m = metinler[dil].projeler;
  const t = proje[dil];
  const kunye = [
    [m.kunye.tur, m.tur[proje.tur]],
    [m.kunye.durum, proje.durum && m.durum[proje.durum]],
    [m.kunye.etiketler, t.etiketler.join(", ")],
  ].filter(([, deger]) => deger);

  return (
    <article className="kap pt-10 pb-20 lg:pt-14 lg:pb-28">
      <a
        href={YOLLAR[dil].projeler}
        className="inline-flex items-center gap-2 py-2 font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {m.tumu}
      </a>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="bolum-basligi">{t.ad}</h1>
          <div className="mt-6 max-w-[60ch] space-y-4 text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl sm:leading-relaxed">
            {t.aciklama.trim().split(/\n\s*\n/).map((paragraf) => (
              <p key={paragraf}>{paragraf}</p>
            ))}
          </div>
          {proje.baglantilar.length > 0 && (
            <ul aria-label={m.kunye.baglantilar} className="mt-9 flex flex-wrap gap-4">
              {proje.baglantilar.map((b, i) => (
                <li key={b.adres}>
                  <Button asChild size="lg" variant={i === 0 ? "default" : "outline"}>
                    <a href={b.adres}>
                      {b[dil]}
                      <ArrowUpRight aria-hidden />
                    </a>
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <dl className="self-end lg:col-span-4 lg:col-start-9">
          {kunye.map(([etiket, deger]) => (
            <div key={etiket} className="flex justify-between gap-6 border-t py-4 last:border-b">
              <dt className="text-muted-foreground">{etiket}</dt>
              <dd className="text-right font-medium">{deger}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Image
        src={proje.kapak}
        alt={t.kapakMetni}
        width={1600}
        height={1000}
        loading="eager"
        className="mt-12 aspect-16/10 w-full rounded-2xl border object-cover lg:mt-16 lg:aspect-16/9"
      />

      {proje.galeri.length > 0 && (
        <section className="pt-20">
          <h2 className="font-display text-3xl font-semibold">{m.galeri}</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {proje.galeri.map((g) => (
              <li key={g.dosya} className="overflow-hidden rounded-2xl border bg-surface">
                <Image src={g.dosya} alt={g[dil]} width={1600} height={1000} className="h-auto w-full" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
