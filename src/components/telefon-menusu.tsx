"use client";

/** Telefonda açılan menü. Aynı sayfadaki bir bölüme gidildiğinde kendiliğinden kapanır. */
export function TelefonMenusu({ baglantilar }: { baglantilar: { ad: string; adres: string }[] }) {
  return (
    <div id="menu" popover="auto" className="menu-paneli border-b lg:hidden">
      <ul className="kap divide-y">
        {baglantilar.map((b) => (
          <li key={b.adres}>
            <a
              href={b.adres}
              onClick={() => document.getElementById("menu")?.hidePopover()}
              className="block py-5 font-display text-2xl font-semibold"
            >
              {b.ad}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
