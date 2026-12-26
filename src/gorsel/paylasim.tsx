import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { metinler, sirket, type Dil } from "../../content/metinler";

const oku = (dosya: string) => fs.readFileSync(path.join(process.cwd(), dosya));
const veri = (tur: string, dosya: string) => `data:${tur};base64,${oku(dosya).toString("base64")}`;

/** Bağlantı paylaşıldığında görünen 1200×630 görsel; derleme sırasında bir kez üretilir. */
export function paylasimGorseli(dil: Dil) {
  const [ilk, orta, son] = metinler[dil].giris.baslik.map((s) => s.toLocaleUpperCase(dil));
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#080d17", color: "#f2f5fa", fontFamily: "Outfit" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={veri("image/jpeg", "src/gorsel/cekirdek.jpg")} width={713} height={600} style={{ position: "absolute", right: -90, top: 15 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 64px 72px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 34, letterSpacing: 5 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" src={veri("image/svg+xml", "src/app/icon.svg")} width={76} height={76} />
            {sirket.marka}
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 74, lineHeight: 1.06, letterSpacing: -1.5 }}>
            <span>{ilk}</span>
            <span style={{ color: "#46b8ff" }}>{orta}</span>
            <span>{son}</span>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#a3b2cb" }}>{sirket.alanAdi}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Outfit", data: oku("src/gorsel/outfit-700.ttf"), weight: 700 }] },
  );
}
