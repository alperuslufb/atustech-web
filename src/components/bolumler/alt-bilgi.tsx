import { metinler, sirket, type Dil } from "../../../content/metinler";
import paket from "../../../package.json";
import { LogoYazisi, Simge } from "@/components/logo";

export function AltBilgi({ dil }: { dil: Dil }) {
  const m = metinler[dil].altBilgi;
  const kunye = [
    [m.mersis, sirket.mersis],
    [m.sicil, `${sirket.sicilNo} (${sirket.sicilYeri})`],
    [m.kep, sirket.kep],
    [m.adres, sirket.adres.join(" ")],
  ];
  return (
    <footer className="relative border-t bg-surface">
      <div aria-hidden className="absolute -top-px left-0 h-0.5 w-3/5 bg-linear-to-r from-(--sinyal) to-transparent" />
      <div className="kap py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="flex w-fit flex-col items-center gap-4 lg:col-span-4">
            <span className="block h-32"><Simge kimlik="alt" /></span>
            <span className="block h-11"><LogoYazisi kimlik="alt" /></span>
          </div>
          <div className="lg:col-span-8">
            <p className="font-semibold" lang="tr">{sirket.unvan}</p>
            <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {kunye.map(([etiket, deger]) => (
                <div key={etiket}>
                  <dt className="text-sm text-muted-foreground">{etiket}</dt>
                  <dd className="mt-1.5 break-words">{deger}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t pt-6 text-sm text-muted-foreground">
          <p>{m.gizlilik}</p>
          <p className="font-mono text-xs leading-5">{m.surum} {paket.version}</p>
        </div>
      </div>
    </footer>
  );
}
