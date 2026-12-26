"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Bölümleri birbirine bağlayan sinyal hattı. Sayfadaki [data-sinyal="x,y"] işaretlerinden sırayla
 * geçer; işaretin değeri hattın o noktadaki yönüdür. Kaydırdıkça çizilir, üzerinde ışık ilerler.
 *
 * Yol hesabı "Arc & Signal" tasarımından uyarlandı (MIT, licenses/OpenLandingPage-MIT.txt).
 */
type Nokta = { x: number; y: number; tx: number; ty: number };

const yuvarla = (n: number) => Math.round(n * 10) / 10;

function yolKur(noktalar: Nokta[], kayma = 0): string {
  const p = noktalar.map((n, i) => {
    const uc = i === 0 || i === noktalar.length - 1;
    const boy = Math.hypot(n.tx, n.ty) || 1;
    const k = uc ? kayma * 0.3 : kayma;
    return { ...n, x: n.x - (n.ty / boy) * k, y: n.y + (n.tx / boy) * k };
  });
  let d = `M${yuvarla(p[0].x)} ${yuvarla(p[0].y)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b] = [p[i], p[i + 1]];
    const enUzun = Math.max(24, Math.hypot(b.x - a.x, b.y - a.y) * 0.48);
    const oa = Math.min(1, enUzun / (Math.hypot(a.tx, a.ty) || 1));
    const ob = Math.min(1, enUzun / (Math.hypot(b.tx, b.ty) || 1));
    d += `C${yuvarla(a.x + a.tx * oa)} ${yuvarla(a.y + a.ty * oa)} ${yuvarla(b.x - b.tx * ob)} ${yuvarla(b.y - b.ty * ob)} ${yuvarla(b.x)} ${yuvarla(b.y)}`;
  }
  return d;
}

export function SinyalHatti() {
  const kutu = useRef<HTMLDivElement>(null);
  const cizilen = useRef<SVGGElement>(null);
  const [yol, setYol] = useState<{ en: number; boy: number; d: string; sol: string; sag: string; noktalar: Nokta[] } | null>(null);

  useEffect(() => {
    const kok = kutu.current?.parentElement;
    if (!kok) return;
    let kare = 0;

    const olc = () => {
      const k = kok.getBoundingClientRect();
      // Dar ekranda kartlar bütün genişliği kaplar; hatta yer kalmaz.
      if (k.width < 1024) return setYol(null);
      const noktalar = [...kok.querySelectorAll<HTMLElement>("[data-sinyal]")].map((e) => {
        const r = e.getBoundingClientRect();
        const [tx, ty] = e.dataset.sinyal!.split(",").map(Number);
        return { x: r.left - k.left, y: r.top - k.top, tx, ty };
      });
      if (noktalar.length < 2) return setYol(null);
      setYol({ en: k.width, boy: k.height, d: yolKur(noktalar), sol: yolKur(noktalar, -4.5), sag: yolKur(noktalar, 4.5), noktalar });
    };
    const planla = () => {
      cancelAnimationFrame(kare);
      kare = requestAnimationFrame(olc);
    };
    const izleyici = new ResizeObserver(planla);
    izleyici.observe(kok);
    return () => {
      cancelAnimationFrame(kare);
      izleyici.disconnect();
    };
  }, []);

  useEffect(() => {
    const g = cizilen.current;
    const kok = kutu.current?.parentElement;
    if (!g || !kok || !yol) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return g.style.setProperty("--kalan", "0");
    let kare = 0;
    const ana = g.querySelector("path")!;
    const toplam = ana.getTotalLength();
    // Ekranın altından biraz yukarıya denk gelen yol uzunluğunu bulur; hat oraya kadar çizilir.
    const guncelle = () => {
      const sinir = innerHeight * 0.82 - kok.getBoundingClientRect().top;
      let alt = 0, ust = toplam;
      for (let i = 0; i < 12; i++) {
        const orta = (alt + ust) / 2;
        if (ana.getPointAtLength(orta).y < sinir) alt = orta;
        else ust = orta;
      }
      g.style.setProperty("--kalan", String(1 - alt / toplam));
    };
    const planla = () => {
      cancelAnimationFrame(kare);
      kare = requestAnimationFrame(guncelle);
    };
    guncelle();
    addEventListener("scroll", planla, { passive: true });
    return () => {
      cancelAnimationFrame(kare);
      removeEventListener("scroll", planla);
    };
  }, [yol]);

  const cizgi = { pathLength: 1, strokeDasharray: "1 1", style: { strokeDashoffset: "var(--kalan, 1)" } };

  return (
    <div ref={kutu} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {yol && (
        <>
          <svg width={yol.en} height={yol.boy} fill="none" className="absolute inset-0">
            <path d={yol.d} className="stroke-trace" strokeOpacity={0.5} strokeDasharray="5 8" />
            <g ref={cizilen} strokeLinecap="round">
              <path d={yol.d} stroke="rgb(var(--isik) / 0.2)" strokeWidth={18} {...cizgi} />
              <path d={yol.sol} stroke="var(--sinyal)" strokeOpacity={0.55} strokeWidth={1.4} {...cizgi} />
              <path d={yol.sag} stroke="var(--sinyal)" strokeOpacity={0.55} strokeWidth={1.4} {...cizgi} />
              <path d={yol.d} stroke="var(--sinyal)" strokeWidth={3} {...cizgi} />
            </g>
          </svg>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="sinyal-paketi"
              style={{ offsetPath: `path("${yol.d}")`, offsetAnchor: "center", animationDelay: `${i * -5.3}s` }}
            />
          ))}
        </>
      )}
    </div>
  );
}
