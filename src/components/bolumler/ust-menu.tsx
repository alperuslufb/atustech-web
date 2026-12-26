import { Menu } from "lucide-react";
import { metinler, type Dil } from "../../../content/metinler";
import { DilDegistirici } from "@/components/dil-degistirici";
import { LogoYazisi, Simge } from "@/components/logo";
import { TelefonMenusu } from "@/components/telefon-menusu";
import { TemaDugmesi } from "@/components/tema-dugmesi";
import { Button } from "@/components/ui/button";
import { YOLLAR } from "@/lib/adres";

export function UstMenu({ dil }: { dil: Dil }) {
  const m = metinler[dil].menu;
  const kok = YOLLAR[dil].anaSayfa;
  const baglantilar = [
    { ad: m.neYapiyoruz, adres: `${kok}#ne-yapiyoruz` },
    { ad: m.projeler, adres: YOLLAR[dil].projeler },
    { ad: m.hakkimizda, adres: `${kok}#hakkimizda` },
  ];
  const iletisim = { ad: m.iletisim, adres: YOLLAR[dil].iletisim };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
      <nav className="kap flex h-18 items-center justify-between gap-2 sm:gap-6">
        <a href={kok} aria-label={m.anaSayfa} className="flex items-center gap-2 rounded-sm sm:gap-3 py-2">
          <span className="block h-9 sm:h-10">
            <Simge kimlik="ust" sade />
          </span>
          <span className="block h-6 sm:h-7">
            <LogoYazisi kimlik="ust" />
          </span>
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {baglantilar.map((b) => (
            <li key={b.adres}>
              <a
                href={b.adres}
                className="relative block py-3 font-medium text-muted-foreground transition-colors after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform hover:text-foreground hover:after:scale-x-100"
              >
                {b.ad}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center">
          <DilDegistirici dil={dil} etiket={m.digerDil} />
          <TemaDugmesi etiket={m.tema} />
          <Button asChild variant="outline" size="sm" className="ml-3 hidden lg:inline-flex">
            <a href={iletisim.adres}>{iletisim.ad}</a>
          </Button>
          <button
            type="button"
            popoverTarget="menu"
            aria-label={m.ac}
            className="ml-1 grid size-11 cursor-pointer place-items-center rounded-xl border bg-surface lg:hidden"
          >
            <Menu aria-hidden className="size-5" />
          </button>
        </div>
      </nav>

      <TelefonMenusu baglantilar={[...baglantilar, iletisim]} />
    </header>
  );
}
