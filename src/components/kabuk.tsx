import { metinler, type Dil } from "../../content/metinler";
import { AltBilgi } from "@/components/bolumler/alt-bilgi";
import { UstMenu } from "@/components/bolumler/ust-menu";
import { yaziTipleri } from "@/lib/yazi";

// Site koyu açılır; ziyaretçi açık temayı seçtiyse sayfa çizilmeden önce uygulanır.
const TEMA_BETIGI = `try{if(localStorage.getItem("tema")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

/** Bütün sayfaların ortak iskeleti: üst menü, içerik, alt bilgi. */
export function Kabuk({ dil, children }: { dil: Dil; children: React.ReactNode }) {
  return (
    <html lang={dil} data-theme="dark" className={yaziTipleri} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: TEMA_BETIGI }} />
        <a
          href="#icerik"
          className="sr-only z-50 bg-primary px-4 py-3 font-medium text-primary-foreground focus:not-sr-only rounded-lg focus:fixed focus:top-3 focus:left-3"
        >
          {metinler[dil].menu.icerigeGec}
        </a>
        <div aria-hidden className="ortam" />
        <UstMenu dil={dil} />
        <main id="icerik">{children}</main>
        <AltBilgi dil={dil} />
      </body>
    </html>
  );
}
