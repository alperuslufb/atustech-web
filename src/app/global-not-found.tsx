import type { Metadata, Viewport } from "next";
import { metinler } from "../../content/metinler";
import { Kabuk } from "@/components/kabuk";
import { Button } from "@/components/ui/button";
import { YOLLAR } from "@/lib/adres";
import "./globals.css";

export const metadata: Metadata = { title: `${metinler.tr.bulunamadi.baslik} | ATUSTECH` };

export const viewport: Viewport = { themeColor: "#080d17" };

/** GitHub Pages iki dil için de aynı 404 sayfasını gösterir; bu yüzden metin iki dildedir. */
export default function BulunamadiSayfasi() {
  const { tr, en } = metinler;
  return (
    <Kabuk dil="tr">
      <section className="kap flex min-h-[calc(100svh-4.5rem)] flex-col justify-center py-20">
        <p className="font-mono text-sm text-primary">404</p>
        <h1 className="bolum-basligi mt-4">{tr.bulunamadi.baslik}</h1>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">{tr.bulunamadi.metin}</p>
        <p lang="en" className="mt-2 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
          {en.bulunamadi.baslik}. {en.bulunamadi.metin}
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Button asChild size="lg">
            <a href={YOLLAR.tr.anaSayfa}>{tr.bulunamadi.anaSayfa}</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={YOLLAR.en.anaSayfa} lang="en" hrefLang="en">{en.bulunamadi.anaSayfa}</a>
          </Button>
        </div>
      </section>
    </Kabuk>
  );
}
