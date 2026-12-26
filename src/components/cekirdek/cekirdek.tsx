"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "cn";
import type { Alan } from "./sahne";

const DAMLA = {
  yazilim: "top-[19%] left-0 sm:left-[4%]",
  donanim: "right-0 bottom-[17%] sm:right-[3%]",
} as const;

/**
 * Önce hafif bir duran görsel gösterilir. Geniş ekranda, sayfa yüklendikten sonra üç boyutlu
 * çizim onun yerine geçer. Telefonda, "hareketi azalt" ya da veri tasarrufu açıkken görsel kalır.
 */
export function Cekirdek({ etiketler }: { etiketler: Record<Alan, string> }) {
  const sahne = useRef<HTMLDivElement>(null);
  const durum = useRef<{ odak: Alan | null }>({ odak: null });
  const [canli, setCanli] = useState(false);
  const [odak, setOdak] = useState<Alan | null>(null);

  useEffect(() => {
    const kap = sahne.current;
    const uygun = matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const tasarruf = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!kap || tasarruf) return;

    let iptal = false;
    let kaldir: (() => void) | undefined;

    const kur = async () => {
      if (iptal || kaldir || !uygun.matches) return;
      try {
        const { cekirdekKur } = await import("./sahne");
        if (iptal || kaldir) return;
        kaldir = cekirdekKur(kap, durum.current, () => setCanli(true));
      } catch {
        // WebGL yoksa duran görsel yerinde kalır.
      }
    };
    const degisti = () => {
      if (uygun.matches) return void kur();
      kaldir?.();
      kaldir = undefined;
      setCanli(false);
    };

    let bekleyen: ReturnType<typeof setTimeout> | undefined;
    const baslat = () => {
      bekleyen = setTimeout(kur, 200);
    };
    if (document.readyState === "complete") baslat();
    else addEventListener("load", baslat, { once: true });
    uygun.addEventListener("change", degisti);

    return () => {
      iptal = true;
      clearTimeout(bekleyen);
      removeEventListener("load", baslat);
      uygun.removeEventListener("change", degisti);
      kaldir?.();
      setCanli(false);
    };
  }, []);

  const odakla = (alan: Alan | null) => {
    durum.current.odak = alan;
    setOdak(alan);
  };

  return (
    <div className="relative mx-auto aspect-[760/640] w-full max-w-[52rem]">
      <svg viewBox="0 0 760 640" fill="none" aria-hidden className="absolute inset-0 size-full overflow-visible">
        <defs>
          <radialGradient id="cekirdek-isik">
            <stop stopColor="rgb(var(--isik))" stopOpacity={0.3} />
            <stop offset={0.55} stopColor="rgb(var(--isik))" stopOpacity={0.1} />
            <stop offset={1} stopColor="rgb(var(--isik))" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="cekirdek-hat" x1={1} y1={0} x2={0} y2={1}>
            <stop stopColor="var(--sinyal-uc)" />
            <stop offset={0.5} stopColor="var(--sinyal)" />
            <stop offset={1} stopColor="var(--sinyal)" stopOpacity={0.75} />
          </linearGradient>
        </defs>
        <circle cx={400} cy={315} r={330} fill="url(#cekirdek-isik)" />
        <g className="stroke-trace" strokeOpacity={0.45}>
          <path d="M400 20L745 315L400 610L55 315Z" />
          <path d="M400 80L675 315L400 550L125 315Z" strokeDasharray="4 7" />
        </g>
        {/* Sağ üstten giren, sol alttan çıkan sinyal demeti */}
        <g strokeLinecap="round">
          <g stroke="rgb(var(--isik) / 0.22)" strokeWidth={17}>
            <path d="M752 30C666 48 578 86 500 137M324 476C268 512 222 566 212 640" />
          </g>
          <g stroke="var(--sinyal)" strokeOpacity={0.6} strokeWidth={1.5}>
            <path d="M752 25C662 43 574 81 497 133M752 35C670 53 582 91 503 141M320 472C263 508 217 564 207 640M328 480C273 516 227 568 217 640" />
          </g>
          <path d="M752 30C666 48 578 86 500 137M324 476C268 512 222 566 212 640" stroke="url(#cekirdek-hat)" strokeWidth={3} />
        </g>
        {/* Etiketlerden çekirdeğe giden ince çizgiler */}
        <g strokeWidth={1.25} className="max-sm:hidden">
          <path d="M80 142H215L268 190" className={odak === "yazilim" ? "stroke-primary" : "stroke-trace"} />
          <path d="M700 512H560L520 462" className={odak === "donanim" ? "stroke-primary" : "stroke-trace"} />
        </g>
      </svg>

      <picture className={cn("absolute inset-0 transition-opacity duration-500", canli && "opacity-0")}>
        <source media="(max-width: 640px)" srcSet="/cekirdek/cekirdek-kucuk.webp" />
        <img
          src="/cekirdek/cekirdek.webp"
          alt=""
          width={1216}
          height={1024}
          fetchPriority="high"
          className="size-full"
        />
      </picture>
      <div ref={sahne} data-cekirdek className={cn("absolute inset-0 transition-opacity duration-500", !canli && "opacity-0")} />

      {(["yazilim", "donanim"] as const).map((alan) => (
        <a
          key={alan}
          href={`#${alan}`}
          onPointerEnter={() => odakla(alan)}
          onPointerLeave={() => odakla(null)}
          onFocus={() => odakla(alan)}
          onBlur={() => odakla(null)}
          className={cn(
            "absolute rounded-full border border-trace bg-background/90 px-4 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary",
            DAMLA[alan],
          )}
        >
          {etiketler[alan]}
        </a>
      ))}
      <span data-sinyal="-70,150" aria-hidden className="absolute bottom-0 left-[27.9%] size-0" />
    </div>
  );
}
