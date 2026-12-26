// Derlenmiş sitedeki (out/) kırık iç bağlantıları, eksik dosyaları ve sayfa içi hedefleri bulur.
// Çalıştırma: pnpm build && pnpm baglanti
import fs from "node:fs";
import path from "node:path";

const KOK = path.resolve("out");
const SITE = `https://${fs.readFileSync("public/CNAME", "utf8").trim()}`;
const dosyalar = fs.readdirSync(KOK, { recursive: true, withFileTypes: true })
  .filter((d) => d.isFile())
  .map((d) => path.join(d.parentPath, d.name));

/** Site içi bir adresin out/ içindeki dosyası; yoksa null. */
function dosyaBul(yol) {
  const tam = path.join(KOK, decodeURIComponent(yol));
  if (yol.endsWith("/")) return fs.existsSync(path.join(tam, "index.html")) ? path.join(tam, "index.html") : null;
  return fs.existsSync(tam) && fs.statSync(tam).isFile() ? tam : null;
}

const kimlikler = new Map();
const kimlikVar = (dosya, ad) => {
  if (!kimlikler.has(dosya)) {
    kimlikler.set(dosya, new Set([...fs.readFileSync(dosya, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return kimlikler.get(dosya).has(ad);
};

const sorunlar = [];
let sayi = 0;
for (const dosya of dosyalar.filter((d) => /\.(html|xml|webmanifest)$/.test(d))) {
  const ad = path.relative(KOK, dosya).replaceAll("\\", "/");
  const sayfa = new URL(ad.replace(/index\.html$/, ""), `${SITE}/`);
  const metin = fs.readFileSync(dosya, "utf8");
  const adresler = [
    ...[...metin.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]).filter((a) => !/^(mailto|tel|data):/.test(a)),
    ...[...metin.matchAll(/\scontent="(https?:[^"]+)"/g)].map((m) => m[1]),
    ...[...metin.matchAll(/\ssrcset="([^"]+)"/gi)].flatMap((m) => m[1].split(",").map((s) => s.trim().split(/\s+/)[0])),
    ...[...metin.matchAll(/<loc>([^<]+)<\/loc>|"src":\s*"([^"]+)"/g)].map((m) => m[1] ?? m[2]),
  ];
  for (const ham of new Set(adresler)) {
    const adres = new URL(ham.replaceAll("&amp;", "&"), sayfa);
    if (adres.origin !== SITE) continue; // Dış siteler geçici olarak kapanabilir; derlemeyi durdurmaz.
    sayi++;
    const hedef = dosyaBul(adres.pathname);
    if (!hedef) sorunlar.push(`${ad}: ${ham} bulunamadı`);
    else if (adres.hash && hedef.endsWith(".html") && !kimlikVar(hedef, decodeURIComponent(adres.hash.slice(1)))) {
      sorunlar.push(`${ad}: ${ham} sayfada böyle bir bölüm yok`);
    }
  }
}
for (const harita of dosyalar.filter((d) => d.endsWith(".map"))) sorunlar.push(`kaynak harita yayınlanmamalı: ${path.relative(KOK, harita)}`);

if (sorunlar.length) {
  console.error(`${sorunlar.length} sorun bulundu:\n${sorunlar.map((s) => `  - ${s}`).join("\n")}`);
  process.exit(1);
}
console.log(`${sayi} iç bağlantı denetlendi, kırık yok.`);
