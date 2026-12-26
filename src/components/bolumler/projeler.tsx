import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { cn } from "cn";
import { metinler, type Dil } from "../../../content/metinler";
import { Button } from "@/components/ui/button";
import { YOLLAR, projeAdresi } from "@/lib/adres";
import type { Proje } from "@/lib/projeler";

type Boy = "tam" | "yarim" | "ucte";

/** Geniş ekrandaki 6 sütunda kartın payı; proje sayısı kaç olursa olsun satırlar dolu kalır. */
function kartBoyu(sira: number, toplam: number): Boy {
  if (toplam === 1) return "tam";
  if (toplam === 2 || toplam === 4) return "yarim";
  if (toplam % 3 === 1 && sira === 0) return "tam";
  if (toplam % 3 === 2 && sira < 2) return "yarim";
  return "ucte";
}

const SUTUN: Record<Boy, string> = { tam: "lg:col-span-6", yarim: "lg:col-span-3", ucte: "lg:col-span-2" };

function Kart({ proje, dil, boy, ortadaTam, Baslik }: { proje: Proje; dil: Dil; boy: Boy; ortadaTam: boolean; Baslik: "h2" | "h3" }) {
  const m = metinler[dil].projeler;
  const t = proje[dil];
  const buyuk = boy === "tam";
  const baglanti = proje.baglantilar[0];
  const kunye = [proje.durum && m.durum[proje.durum], m.tur[proje.tur], ...t.etiketler].filter(Boolean);

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border bg-surface transition-colors duration-300 hover:border-trace",
        SUTUN[boy],
        ortadaTam && "md:col-span-2",
        buyuk && "lg:grid lg:grid-cols-12",
      )}
    >
      <Image
        src={proje.kapak}
        alt={t.kapakMetni}
        width={1600}
        height={1000}
        className={cn("aspect-16/10 w-full object-cover", buyuk && "lg:order-2 lg:col-span-7 lg:h-full")}
      />
      <div className={cn("flex grow flex-col items-start p-6 sm:p-8", buyuk && "lg:col-span-5 lg:p-12")}>
        <Baslik className={cn("font-display text-2xl font-semibold", buyuk && "sm:text-4xl")}>
          {/* Bağlantının alanı bütün kartı kaplar; dış bağlantı düğmesi onun üstünde kalır. */}
          <a
            href={projeAdresi(dil, proje.slug)}
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-ring"
          >
            {t.ad}
          </a>
        </Baslik>
        <p className={cn("mt-4 leading-relaxed text-pretty text-muted-foreground", buyuk && "sm:text-lg")}>{t.ozet}</p>
        <ul className="mt-6 mb-8 flex flex-wrap gap-2 text-sm">
          {kunye.map((k, i) => (
            <li key={k} className={cn("rounded-full border px-3 py-1", i === 0 && proje.durum ? "border-primary text-primary" : "text-muted-foreground")}>
              {k}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex min-h-11 flex-wrap items-center gap-x-6 gap-y-4">
          {baglanti && (
            <Button asChild variant={buyuk ? "default" : "outline"} className="relative z-10">
              <a href={baglanti.adres}>
                {baglanti[dil]}
                <ArrowUpRight aria-hidden />
              </a>
            </Button>
          )}
          <span aria-hidden className="inline-flex items-center gap-2 text-sm font-semibold transition-colors group-hover:text-primary">
            {m.ayrintilar}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}

/** Ana sayfada ilk altı proje; /projeler sayfasında ("sayfa") hepsi. */
export function Projeler({ dil, projeler, sayfa = false }: { dil: Dil; projeler: Proje[]; sayfa?: boolean }) {
  const m = metinler[dil].projeler;
  const gosterilen = sayfa ? projeler : projeler.slice(0, 6);
  const n = gosterilen.length;
  const Baslik = sayfa ? "h1" : "h2";
  return (
    <section id="projeler" className={cn("kap relative py-20 lg:py-28", sayfa && "lg:pt-24")}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <Baslik className="bolum-basligi">{m.baslik}</Baslik>
        {!sayfa && projeler.length > 1 && (
          <a href={YOLLAR[dil].projeler} className="inline-flex items-center gap-2 py-2 font-semibold transition-colors hover:text-primary">
            {m.tumu}
            <ArrowRight aria-hidden className="size-4" />
          </a>
        )}
      </div>
      <div className="relative mt-10 lg:mt-14">
        <span data-sinyal="40,130" aria-hidden className="absolute top-0 left-[73%]" />
        {!sayfa && <span data-sinyal="0,130" aria-hidden className="absolute bottom-0 left-[73%]" />}
        <div className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {gosterilen.map((p, i) => (
            <Kart
              key={p.slug}
              proje={p}
              dil={dil}
              boy={kartBoyu(i, n)}
              ortadaTam={n % 2 === 1 && i === 0}
              Baslik={sayfa ? "h2" : "h3"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
