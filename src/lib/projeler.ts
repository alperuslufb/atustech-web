import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { z } from "zod";

const metin = z.object({
  ad: z.string().min(1),
  ozet: z.string().min(1),
  aciklama: z.string().min(1),
  etiketler: z.array(z.string()).default([]),
  kapakMetni: z.string().min(1),
});

const gorselYolu = z.string().regex(/^\/projeler\//, "/projeler/ ile başlamalı");

const sema = z.strictObject({
  slug: z.string().regex(/^[a-z0-9-]+$/, "yalnız küçük harf, rakam ve tire içermeli"),
  sira: z.number(),
  durum: z.enum(["yayinda", "gelistiriliyor", "planlaniyor"]).optional(),
  tur: z.enum(["yazilim", "donanim", "ikisi"]),
  kapak: gorselYolu,
  galeri: z
    .array(z.object({ dosya: gorselYolu, tr: z.string().min(1), en: z.string().min(1) }))
    .default([]),
  baglantilar: z
    .array(z.object({ adres: z.url(), tr: z.string().min(1), en: z.string().min(1) }))
    .default([]),
  tr: metin,
  en: metin,
});

export type Proje = z.infer<typeof sema>;

const KLASOR = path.join(process.cwd(), "content", "projeler");

/** content/projeler içindeki her .yaml dosyası bir projedir. */
export function projeleriOku(): Proje[] {
  return fs
    .readdirSync(KLASOR)
    .filter((dosya) => dosya.endsWith(".yaml"))
    .map((dosya) => {
      const sonuc = sema.safeParse(parse(fs.readFileSync(path.join(KLASOR, dosya), "utf8")));
      if (!sonuc.success) {
        const sorunlar = sonuc.error.issues.map((s) => `  - ${s.path.join(".")}: ${s.message}`);
        throw new Error(`content/projeler/${dosya} okunamadı:\n${sorunlar.join("\n")}`);
      }
      const proje = sonuc.data;
      for (const yol of [proje.kapak, ...proje.galeri.map((g) => g.dosya)]) {
        if (!fs.existsSync(path.join(process.cwd(), "public", yol))) {
          throw new Error(`content/projeler/${dosya}: görsel bulunamadı: public${yol}`);
        }
      }
      return proje;
    })
    .sort((a, b) => a.sira - b.sira);
}
