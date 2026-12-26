/**
 * Sitedeki bütün metinler bu dosyadadır (projeler hariç: content/projeler).
 * Her metnin Türkçesi "tr", İngilizcesi "en" altında durur.
 */

export type Dil = "tr" | "en";

/** Şirket künyesi. Resmî bilgiler olduğu için iki dilde de aynı yazılır. */
export const sirket = {
  marka: "ATUSTECH",
  unvan: "ATUSTECH YAZILIM VE DONANIM LİMİTED ŞİRKETİ",
  mersis: "0103162370300001",
  sicilNo: "1168231",
  sicilYeri: "İstanbul",
  adres: ["İçmeler Mah. Çağdaş Sk.", "Vema Rezidans A No: 2 A / 173", "Tuzla / İSTANBUL"],
  kep: "atustechyazilim@hs01.kep.tr",
  /** E-posta adresi belli olunca tırnak içine yazın; sitede kendiliğinden görünür. */
  eposta: "",
  alanAdi: "atustechyazilim.com",
} as const;

export const metinler = {
  tr: {
    seo: {
      baslik: "ATUSTECH | Yazılım ve donanım",
      aciklama:
        "ATUSTECH, İstanbul Tuzla'da yazılım ve donanım geliştiren bir teknoloji şirketidir. İlk ürünü Koza Kampüs.",
      projeler: "ATUSTECH'in geliştirdiği yazılım ve donanım projeleri.",
      iletisim: "ATUSTECH'in açık adresi ve kayıtlı elektronik posta (KEP) adresi.",
      paylasimGorseli: "ATUSTECH logosu ve başlık: Yazılım ve donanım geliştiriyoruz.",
    },
    menu: {
      neYapiyoruz: "Ne yapıyoruz",
      projeler: "Projeler",
      hakkimizda: "Hakkımızda",
      iletisim: "İletişim",
      ac: "Menü",
      icerigeGec: "İçeriğe geç",
      anaSayfa: "ATUSTECH ana sayfa",
      tema: "Açık ve koyu tema arasında geç",
      digerDil: "English",
    },
    giris: {
      /** Başlığın satırları; ortadaki satır vurgu rengiyle yazılır. */
      baslik: ["Yazılım ve", "donanım", "geliştiriyoruz."],
      aciklama: "İlk ürünümüz Koza Kampüs, YKS'ye hazırlanan öğrenciler için bir web ve mobil platform.",
      projeler: "Projelerimiz",
      iletisim: "İletişim",
    },
    neYapiyoruz: {
      baslik: "Ne yapıyoruz",
      mobil: "mobil",
      yazilim: {
        ad: "Yazılım",
        metin: "Web ve mobil platformlar geliştiriyoruz. Bu alandaki ilk ürünümüz Koza Kampüs.",
      },
      donanim: {
        ad: "Donanım",
        metin: "Donanım geliştirme, yazılımla birlikte yürüttüğümüz ikinci çalışma alanımız.",
      },
    },
    projeler: {
      baslik: "Projelerimiz",
      tumu: "Bütün projeler",
      ayrintilar: "Ayrıntılar",
      kunye: { tur: "Tür", durum: "Durum", etiketler: "Etiketler", baglantilar: "Bağlantılar" },
      galeri: "Görseller",
      durum: { yayinda: "Yayında", gelistiriliyor: "Geliştiriliyor", planlaniyor: "Planlanıyor" },
      tur: { yazilim: "Yazılım", donanim: "Donanım", ikisi: "Yazılım ve donanım" },
    },
    hakkimizda: {
      baslik: "Hakkımızda",
      giris: "ATUSTECH, İstanbul Tuzla'da kurulu bir teknoloji şirketi.",
      metin:
        "Yazılımı ve donanımı birlikte ele alıyoruz. İlk ürünümüz Koza Kampüs, YKS'ye hazırlanan öğrencilere web ve mobil üzerinden soru çözümü, deneme, video çözüm ve koçluk sunuyor.",
    },
    iletisim: {
      baslik: "İletişim",
      eposta: "E-posta",
      epostaYaz: "E-posta yaz",
      adres: "Adres",
      kep: "KEP",
      kepNotu: "Resmî yazışmalar içindir.",
      kopyala: "Kopyala",
      kopyalandi: "Kopyalandı",
    },
    altBilgi: {
      mersis: "MERSİS",
      sicil: "Ticaret Sicil No",
      adres: "Adres",
      kep: "KEP",
      gizlilik: "Bu site çerez ve izleme kullanmaz.",
      surum: "Sürüm",
    },
    bulunamadi: {
      baslik: "Sayfa bulunamadı",
      metin: "Aradığınız sayfa taşınmış ya da hiç olmamış olabilir.",
      anaSayfa: "Ana sayfaya dön",
    },
  },
  en: {
    seo: {
      baslik: "ATUSTECH | Software and hardware",
      aciklama:
        "ATUSTECH is a technology company in Tuzla, Istanbul that develops software and hardware. Its first product is Koza Kampüs.",
      projeler: "Software and hardware projects developed by ATUSTECH.",
      iletisim: "Postal address and registered electronic mail (KEP) address of ATUSTECH.",
      paylasimGorseli: "ATUSTECH logo with the headline: We develop software and hardware.",
    },
    menu: {
      neYapiyoruz: "What we do",
      projeler: "Projects",
      hakkimizda: "About",
      iletisim: "Contact",
      ac: "Menu",
      icerigeGec: "Skip to content",
      anaSayfa: "ATUSTECH home",
      tema: "Switch between light and dark theme",
      digerDil: "Türkçe",
    },
    giris: {
      baslik: ["We develop", "software and", "hardware."],
      aciklama: "Our first product, Koza Kampüs, is a web and mobile platform for students preparing for YKS, the Turkish university entrance exam.",
      projeler: "Our projects",
      iletisim: "Contact",
    },
    neYapiyoruz: {
      baslik: "What we do",
      mobil: "mobile",
      yazilim: {
        ad: "Software",
        metin: "We build web and mobile platforms. Our first product in this field is Koza Kampüs.",
      },
      donanim: {
        ad: "Hardware",
        metin: "Hardware development is our second field of work, carried out alongside software.",
      },
    },
    projeler: {
      baslik: "Our projects",
      tumu: "All projects",
      ayrintilar: "Details",
      kunye: { tur: "Type", durum: "Status", etiketler: "Tags", baglantilar: "Links" },
      galeri: "Images",
      durum: { yayinda: "Live", gelistiriliyor: "In development", planlaniyor: "Planned" },
      tur: { yazilim: "Software", donanim: "Hardware", ikisi: "Software and hardware" },
    },
    hakkimizda: {
      baslik: "About",
      giris: "ATUSTECH is a technology company based in Tuzla, Istanbul.",
      metin:
        "We treat software and hardware as one job. Our first product, Koza Kampüs, gives students preparing for the Turkish university entrance exam (YKS) question practice, mock exams, video solutions and coaching on web and mobile.",
    },
    iletisim: {
      baslik: "Contact",
      eposta: "Email",
      epostaYaz: "Write an email",
      adres: "Address",
      kep: "KEP",
      kepNotu: "Registered electronic mail, for official correspondence.",
      kopyala: "Copy",
      kopyalandi: "Copied",
    },
    altBilgi: {
      mersis: "MERSIS",
      sicil: "Trade Registry No",
      adres: "Address",
      kep: "KEP",
      gizlilik: "This site uses no cookies or tracking.",
      surum: "Version",
    },
    bulunamadi: {
      baslik: "Page not found",
      metin: "The page you are looking for may have moved or never existed.",
      anaSayfa: "Go to the home page",
    },
  },
} as const;

export type Metinler = (typeof metinler)[Dil];
