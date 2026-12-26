import type { MetadataRoute } from "next";
import { YOLLAR, projeAdresi, type Sayfa } from "@/lib/adres";
import { projeleriOku } from "@/lib/projeler";
import { SITE } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const ciftler = [
    ...(["anaSayfa", "projeler", "iletisim"] as Sayfa[]).map((s) => ({ tr: YOLLAR.tr[s], en: YOLLAR.en[s] })),
    ...projeleriOku().map(({ slug }) => ({ tr: projeAdresi("tr", slug), en: projeAdresi("en", slug) })),
  ];
  return ciftler.flatMap(({ tr, en }) => {
    const languages = { tr: SITE + tr, en: SITE + en };
    return [tr, en].map((yol) => ({ url: SITE + yol, alternates: { languages } }));
  });
}
