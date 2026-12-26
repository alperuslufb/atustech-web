import type { Metadata } from "next";
import { metinler, sirket, type Dil } from "../../content/metinler";
import { YOLLAR, projeAdresi, type Sayfa } from "@/lib/adres";
import type { Proje } from "@/lib/projeler";

export const SITE = `https://${sirket.alanAdi}`;

function bilgi(dil: Dil, baslik: string, aciklama: string, yollar: Record<Dil, string>): Metadata {
  return {
    title: baslik,
    description: aciklama,
    alternates: {
      canonical: yollar[dil],
      languages: { tr: yollar.tr, en: yollar.en, "x-default": yollar.tr },
    },
    openGraph: {
      type: "website",
      siteName: sirket.marka,
      title: baslik,
      description: aciklama,
      url: yollar[dil],
      locale: dil === "tr" ? "tr_TR" : "en_US",
      images: [{ url: `/og-${dil}.png`, width: 1200, height: 630, alt: metinler[dil].seo.paylasimGorseli }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export function sayfaBilgisi(dil: Dil, sayfa: Sayfa): Metadata {
  const m = metinler[dil];
  const yollar = { tr: YOLLAR.tr[sayfa], en: YOLLAR.en[sayfa] };
  if (sayfa === "anaSayfa") return bilgi(dil, m.seo.baslik, m.seo.aciklama, yollar);
  return bilgi(dil, `${m[sayfa].baslik} | ${sirket.marka}`, m.seo[sayfa], yollar);
}

export function projeBilgisi(dil: Dil, proje: Proje): Metadata {
  return bilgi(dil, `${proje[dil].ad} | ${sirket.marka}`, proje[dil].ozet, {
    tr: projeAdresi("tr", proje.slug),
    en: projeAdresi("en", proje.slug),
  });
}

/** Arama motorları için şirket kaydı; yalnız künyedeki bilgiler. */
export const sirketKaydi = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: sirket.marka,
  legalName: sirket.unvan,
  url: `${SITE}/`,
  logo: `${SITE}/simge-512.png`,
  ...(sirket.eposta ? { email: sirket.eposta } : {}),
  address: {
    "@type": "PostalAddress",
    streetAddress: `${sirket.adres[0]} ${sirket.adres[1]}`,
    addressLocality: "Tuzla",
    addressRegion: "İstanbul",
    addressCountry: "TR",
  },
  identifier: [
    { "@type": "PropertyValue", name: "MERSİS", value: sirket.mersis },
    { "@type": "PropertyValue", name: `Ticaret Sicil No (${sirket.sicilYeri})`, value: sirket.sicilNo },
  ],
};
