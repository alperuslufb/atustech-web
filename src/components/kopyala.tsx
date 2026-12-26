"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

export function Kopyala({ deger, etiket, tamam }: { deger: string; etiket: string; tamam: string }) {
  const [kopyalandi, setKopyalandi] = useState(false);

  const kopyala = async () => {
    try {
      await navigator.clipboard.writeText(deger);
      setKopyalandi(true);
      setTimeout(() => setKopyalandi(false), 2000);
    } catch {
      // Pano izni yoksa metin zaten elle seçilebilir.
    }
  };

  return (
    <Button type="button" variant="outline" size="sm" onClick={kopyala}>
      {kopyalandi ? <Check aria-hidden /> : <Copy aria-hidden />}
      <span aria-live="polite">{kopyalandi ? tamam : etiket}</span>
    </Button>
  );
}
