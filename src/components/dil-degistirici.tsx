"use client";

import { usePathname } from "next/navigation";
import type { Dil } from "../../content/metinler";
import { digerDildekiAdres } from "@/lib/adres";

/** Açık olan sayfanın öteki dildeki hâline götürür. */
export function DilDegistirici({ dil, etiket }: { dil: Dil; etiket: string }) {
  const diger = dil === "tr" ? "en" : "tr";
  return (
    <a
      href={digerDildekiAdres(dil, usePathname() ?? "/")}
      hrefLang={diger}
      lang={diger}
      aria-label={etiket}
      className="grid size-11 place-items-center rounded-full font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      {diger.toUpperCase()}
    </a>
  );
}
