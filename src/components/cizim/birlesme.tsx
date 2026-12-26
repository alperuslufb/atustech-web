"use client";

import { useEffect, useRef } from "react";
import { cn } from "cn";
import { SimgeCizimi } from "@/components/logo";

const KANALLAR = [
  "M744 54C650 66 560 120 452 178",
  "M752 152H592C540 152 500 180 466 204",
  "M752 252H474",
  "M744 352H610C556 352 510 306 466 280",
  "M680 452C600 430 520 368 448 306",
];
const CIKIS = "M286 312C240 380 190 404 120 410C70 414 40 440 24 480";

/** Bütün sinyallerin logoda birleştiği çizim. "Arc & Signal" tasarımından uyarlandı (MIT). */
export function Birlesme({ className }: { className?: string }) {
  const kap = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = kap.current;
    if (!svg) return;
    const izleyici = new IntersectionObserver(([g]) => svg.classList.toggle("durdur", !g.isIntersecting));
    izleyici.observe(svg);
    return () => izleyici.disconnect();
  }, []);

  return (
    <svg ref={kap} viewBox="0 0 760 480" fill="none" aria-hidden className={cn("durdur w-full overflow-visible", className)}>
      <defs>
        <radialGradient id="birlesme-isik">
          <stop stopColor="rgb(var(--isik))" stopOpacity={0.34} />
          <stop offset={1} stopColor="rgb(var(--isik))" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={365} cy={240} r={250} fill="url(#birlesme-isik)" />
      <path d="M365 4V476M60 240H720" className="stroke-border" />
      <g className="halka">
        <circle cx={365} cy={240} r={216} className="stroke-chip" strokeWidth={9} strokeDasharray="190 36 120 28 240 42" />
        <circle cx={365} cy={240} r={216} className="stroke-trace" strokeOpacity={0.7} strokeDasharray="190 36 120 28 240 42" />
        <circle cx={365} cy={240} r={187} className="stroke-trace" strokeOpacity={0.55} strokeWidth={10} strokeDasharray="1 15.32" />
      </g>
      <g className="stroke-trace" strokeOpacity={0.45}>
        <circle cx={365} cy={240} r={168} />
        <circle cx={365} cy={240} r={144} strokeDasharray="4 8" />
      </g>
      <g strokeLinecap="round">
        {[...KANALLAR, CIKIS].map((d, i) => (
          <g key={d}>
            <path d={d} stroke="rgb(var(--isik) / 0.17)" strokeWidth={i === 5 ? 20 : 13} />
            <path d={d} stroke="var(--sinyal)" strokeOpacity={i === 5 ? 1 : 0.7} strokeWidth={i === 5 ? 3.2 : 2.2} />
            <path
              d={d}
              className="akis"
              stroke="var(--sinyal-uc)"
              strokeWidth={4}
              style={{ animationDelay: `${i === 5 ? -2.2 : i * -0.9}s` }}
            />
          </g>
        ))}
      </g>
      <circle cx={365} cy={240} r={122} className="fill-background stroke-trace" strokeWidth={2} />
      <circle cx={365} cy={240} r={110} className="stroke-primary" strokeOpacity={0.6} strokeDasharray="18 7" />
      {[
        [452, 178], [466, 204], [474, 252], [466, 280], [448, 306], [286, 312],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={6} className="fill-background stroke-primary" strokeWidth={2} />
      ))}
      <g transform="translate(365 236) scale(0.205) translate(-701 -392)">
        <SimgeCizimi kimlik="birlesme" />
      </g>
    </svg>
  );
}
