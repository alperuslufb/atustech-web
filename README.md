# ATUSTECH web sitesi

[atustechyazilim.com](https://atustechyazilim.com) sitesinin kaynağı. Site tamamen statiktir: sunucu, veritabanı, çerez ve izleme yoktur. `main` dalına giren her değişiklik kontrol edilir ve kendiliğinden yayınlanır.

## Yeni proje eklemek (üç adım)

Koda dokunmak gerekmez.

1. **Görseli koyun.** `public/projeler/` içinde projenin kısa adıyla bir klasör açın (küçük harf, rakam ve tire; örneğin `yeni-proje`) ve kapak görselini içine koyun. Uygun boyut 1600 × 1000 pikseldir.
2. **Bilgileri yazın.** `content/projeler/koza-kampus.yaml` dosyasını aynı klasörde `yeni-proje.yaml` adıyla kopyalayıp içindekileri değiştirin.
3. **Kaydedin.** Dosyaları GitHub'da `main` dalına kaydedin. Birkaç dakika içinde proje ana sayfada, Projeler sayfasında ve kendi sayfasında, iki dilde görünür.

Dosyada eksik ya da hatalı bir alan varsa site yayınlanmaz, eski hâli açık kalır. GitHub'daki **Actions** sekmesinde hangi alanın düzeltileceği yazar.

| Alan | Ne yazılır |
| --- | --- |
| `slug` | Adresteki kısa ad: küçük harf, rakam ve tire |
| `sira` | Sıralama; küçük sayı önce gelir |
| `durum` | `yayinda`, `gelistiriliyor` ya da `planlaniyor`. Yazılmazsa etiket görünmez |
| `tur` | `yazilim`, `donanim` ya da `ikisi` |
| `kapak` | Kapak görseli, örneğin `/projeler/yeni-proje/kapak.webp` |
| `galeri` | Ek görseller: `dosya` ile `tr` ve `en` açıklaması. Yoksa `[]` |
| `baglantilar` | `adres` ile düğmede yazacak `tr` ve `en` metni. İlki kartta da görünür. Yoksa `[]` |
| `tr`, `en` | `ad`, `ozet` (tek cümle), `aciklama` (uzun metin), `etiketler`, `kapakMetni` (görselin kısa tarifi) |

## Metinleri değiştirmek

Projeler dışındaki bütün yazılar ve şirket künyesi `content/metinler.ts` dosyasındadır. İletişim e-postası belli olunca aynı dosyadaki `eposta: ""` satırında tırnakların içine yazılması yeterlidir; adres, kopyala düğmesi ve e-posta bağlantısı kendiliğinden görünür.

## Bilgisayarda çalıştırmak

Node.js 24 ve pnpm gerekir.

```bash
pnpm install
pnpm dev       # http://localhost:3000
pnpm kontrol   # tip, lint, derleme ve kırık bağlantı kontrolü
```

## Haklar

Site metinleri, ATUSTECH adı ve logosu ATUSTECH YAZILIM VE DONANIM LİMİTED ŞİRKETİ'ne aittir.

Üçüncü taraflar:

- Tasarım, OpenLandingPage koleksiyonundaki "Arc & Signal" şablonundan uyarlandı (MIT, `licenses/OpenLandingPage-MIT.txt`).
- Yazı tipleri Outfit, Plus Jakarta Sans ve JetBrains Mono (SIL Open Font License, `src/fonts/*-OFL.txt`).
