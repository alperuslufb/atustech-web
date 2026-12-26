// Koza Kampüs için soyut kapak: ipliklerden örülmüş koza. Çalıştırma: node scripts/koza-kapak.mjs
import fs from "node:fs";
const W = 1600, H = 1000, cx = 860, ust = 120, alt = 850, en = 205;
const TEL = 22, ADIM = 44, BURGU = 1.15 * Math.PI;
// Kozanın yarıçapı: uçlarda sivri, ortanın biraz üstünde en geniş.
const yaricap = (t) => en * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.92)), 0.82);

const on = [], arka = [];
for (const yon of [1, -1]) {
  for (let k = 0; k < TEL; k++) {
    let parca = [], onde = null;
    const bitir = () => {
      if (parca.length > 1) (onde ? on : arka).push("M" + parca.map((p) => p.join(" ")).join("L"));
    };
    for (let i = 0; i <= ADIM; i++) {
      const t = i / ADIM, aci = (k / TEL) * 2 * Math.PI + yon * BURGU * t;
      const p = [Math.round(cx + yaricap(t) * Math.cos(aci)), Math.round(ust + (alt - ust) * t + 16 * Math.sin(aci) * Math.sin(Math.PI * t))];
      const simdi = Math.sin(aci) >= 0;
      if (onde !== null && simdi !== onde) {
        parca.push(p);
        bitir();
        parca = [];
      }
      onde = simdi;
      parca.push(p);
    }
    bitir();
  }
}
const izgara = [];
for (let x = 60; x < W; x += 80) izgara.push(`M${x} 0V${H}`);
for (let y = 40; y < H; y += 80) izgara.push(`M0 ${y}H${W}`);

// Koza üstten bir ipliğe asılıdır; alttaki ucu 45 derece kırılan devre yollarına dönüşür.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none"><defs><radialGradient id="i"><stop stop-color="#2f87ff" stop-opacity=".34"/><stop offset="1" stop-color="#2f87ff" stop-opacity="0"/></radialGradient><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#dcefff"/><stop offset=".5" stop-color="#46b8ff"/><stop offset="1" stop-color="#2f87ff"/></linearGradient></defs><rect width="${W}" height="${H}" fill="#0d1526"/><path d="${izgara.join("")}" stroke="#19253c"/><ellipse cx="${cx}" cy="480" rx="430" ry="520" fill="url(#i)"/><g stroke-width="4" stroke-linejoin="round" stroke="#36507c"><path d="M${cx - 26} ${H}V930L${cx - 86} 870H620L560 810H420M${cx + 26} ${H}V930L${cx + 86} 870H1100L1160 810H1300"/></g><path d="M${cx} 0V${ust}M${cx} ${alt}V${H}" stroke="#46b8ff" stroke-width="4"/><path d="${arka.join("")}" stroke="#2a5f9e" stroke-width="1.5" opacity=".55"/><path d="${on.join("")}" stroke="url(#k)" stroke-width="2.4" stroke-linejoin="round"/><g fill="#0d1526" stroke-width="5"><circle cx="410" cy="810" r="11" stroke="#36507c"/><circle cx="1310" cy="810" r="11" stroke="#36507c"/><circle cx="${cx}" cy="${ust}" r="10" stroke="#dcefff"/><circle cx="${cx}" cy="${alt}" r="10" stroke="#46b8ff"/></g></svg>`;
fs.writeFileSync(new URL("../public/projeler/koza-kampus/kapak.svg", import.meta.url), svg);
console.log((svg.length / 1024).toFixed(1) + " KB");
