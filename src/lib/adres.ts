import type { Dil } from "../../content/metinler";

export type Sayfa = "anaSayfa" | "projeler" | "iletisim";

/** Sayfaların iki dildeki adresleri. */
export const YOLLAR: Record<Dil, Record<Sayfa, string>> = {
  tr: { anaSayfa: "/", projeler: "/projeler/", iletisim: "/iletisim/" },
  en: { anaSayfa: "/en/", projeler: "/en/projects/", iletisim: "/en/contact/" },
};

export const projeAdresi = (dil: Dil, slug: string) => `${YOLLAR[dil].projeler}${slug}/`;

/** Açık olan sayfanın öteki dildeki karşılığı; karşılığı yoksa o dilin ana sayfası. */
export function digerDildekiAdres(dil: Dil, yol: string): string {
  const diger: Dil = dil === "tr" ? "en" : "tr";
  const adres = yol.endsWith("/") ? yol : `${yol}/`;
  if (adres.startsWith(YOLLAR[dil].projeler)) return adres.replace(YOLLAR[dil].projeler, YOLLAR[diger].projeler);
  if (adres === YOLLAR[dil].iletisim) return YOLLAR[diger].iletisim;
  return YOLLAR[diger].anaSayfa;
}
