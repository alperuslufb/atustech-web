"use client";

import { Contrast } from "lucide-react";

export function TemaDugmesi({ etiket }: { etiket: string }) {
  const degistir = () => {
    const kok = document.documentElement;
    const yeni = kok.dataset.theme === "dark" ? "light" : "dark";
    kok.dataset.theme = yeni;
    try {
      localStorage.setItem("tema", yeni);
    } catch {
      // Depolama kapalıysa seçim yalnız bu sayfada geçerli olur.
    }
  };

  return (
    <button
      type="button"
      onClick={degistir}
      aria-label={etiket}
      title={etiket}
      className="grid size-11 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
    >
      <Contrast aria-hidden className="size-[1.15rem]" />
    </button>
  );
}
