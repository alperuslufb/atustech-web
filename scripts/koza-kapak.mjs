// Koza Kampüs kapağı: scripts/koza-logo.svg dosyasındaki asıl logoyu sitenin renkleriyle boyar.
// Çalıştırma: node scripts/koza-kapak.mjs
import fs from "node:fs";

const W = 1600, H = 1000;
const kaynak = fs.readFileSync(new URL("koza-logo.svg", import.meta.url), "utf8");
const parcalar = [...kaynak.matchAll(/<path fill="([^"]+)" d="([^"]+)"/g)].map(([, renk, d]) => ({
  renk,
  d: d.trim().replace(/-?\d+\.\d+/g, (n) => String(Number(Number(n).toFixed(1)))),
}));
// Asıl dosyada ilk 8 parça kanatlar ile K'nin ayağı, kalanı kozadır.
const kanat = parcalar.slice(0, 8), koza = parcalar.slice(8);
const birlesik = (p) => p.map(({ d }) => d).join("");

const gecis = (id, [x1, y1, x2, y2], ...duraklar) =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${duraklar
    .map(([yer, renk, opaklik = 1]) => `<stop offset="${yer}" stop-color="${renk}"${opaklik < 1 ? ` stop-opacity="${opaklik}"` : ""}/>`)
    .join("")}</linearGradient>`;
const gecisler = [
  gecis("ust", [760, 1740, 1790, 300], [0, "#1550c4"], [0.4, "#2f87ff"], [0.75, "#46b8ff"], [1, "#a9deff"]),
  gecis("ust-uc", [1480, 700, 1810, 290], [0, "#6cc8ff"], [1, "#eaf6ff"]),
  gecis("gumus", [720, 1740, 1600, 800], [0, "#4f6796"], [0.4, "#a3b2cb"], [1, "#dfe6f1"]),
  gecis("gumus-uc", [1300, 1100, 1760, 640], [0, "#dcdfe9"], [1, "#ffffff"]),
  gecis("ayak", [1200, 1240, 1600, 1780], [0, "#dcdfe9"], [1, "#f9f7f4"]),
  gecis("ayak-golge", [1000, 1300, 1330, 1740], [0, "#9aa4ba"], [1, "#c3c9d8"]),
  gecis("ayak-ust", [960, 1376, 1300, 1260], [0, "#4f6796"], [1, "#8595b5"]),
  gecis("kenar", [1800, 280, 760, 1700], [0, "#ffffff"], [0.55, "#bfe4ff", 0.55], [1, "#bfe4ff", 0]),
  gecis("koza-acik", [560, 450, 520, 1760], [0, "#3a96dc"], [0.3, "#2068c0"], [1, "#113f92"]),
  gecis("koza-orta", [800, 700, 560, 1780], [0, "#17539f"], [1, "#0b2a68"]),
  gecis("koza-koyu", [300, 900, 600, 1780], [0, "#103b80"], [1, "#081c4c"]),
  gecis("iplik", [620, 450, 560, 1780], [0, "#ffffff"], [0.4, "#9adcff"], [1, "#46b8ff"]),
].join("");
const KANAT = ["gumus", "gumus-uc", "gumus-uc", "ust", "ust-uc", "ayak", "ayak-golge", "ayak-ust"];
const KOZA = { "rgb(241,186,62)": "koza-acik", "rgb(227,166,48)": "koza-orta", "rgb(215,153,45)": "koza-koyu" };

// İplikler kozanın bantlarının eğimini izler: her iki kılavuz eğrinin arasına eşit aralıklı teller girer.
const KILAVUZ = [
  [260, 760, 430, 640, 560, 640, 680, 470],
  [250, 960, 470, 820, 640, 830, 740, 650],
  [240, 1180, 430, 960, 700, 1010, 850, 760],
  [310, 1560, 390, 1230, 640, 1190, 890, 900],
  [470, 1830, 500, 1500, 700, 1420, 880, 1180],
  [680, 1900, 680, 1720, 740, 1640, 860, 1480],
];
const TEL = [7, 7, 9, 9, 7];
const iplik = TEL.flatMap((adet, i) =>
  Array.from({ length: adet }, (_, k) => {
    const [x, y, ...egri] = KILAVUZ[i].map((v, j) => Math.round(v + ((KILAVUZ[i + 1][j] - v) * k) / adet));
    return `M${x} ${y}C${egri.join(" ")}`;
  }),
).join("");

const logo = [
  ...kanat.map(({ d }, i) => `<path fill="url(#${KANAT[i]})" d="${d}"/>`),
  ...[0, 3, 5].map((i) => `<path d="${kanat[i].d}" stroke="url(#kenar)" stroke-width="7" stroke-linejoin="round"/>`),
  `<path d="${birlesik(koza)}" stroke="url(#iplik)" stroke-width="14" stroke-linejoin="round"/>`,
  ...koza.map(({ d, renk }) => `<path fill="url(#${KOZA[renk]})" d="${d}"/>`),
  `<path clip-path="url(#koza)" d="${iplik}" stroke="url(#iplik)" stroke-width="6"/>`,
].join("");

const izgara = [];
for (let x = 60; x < W; x += 80) izgara.push(`M${x} 0V${H}`);
for (let y = 40; y < H; y += 80) izgara.push(`M0 ${y}H${W}`);

// Sayfadaki sinyal hattı kapağa x=860'tan girip çıkar; sapa ve kozanın dibine bağlanır.
const oran = 0.46, tx = 860 - 1040 * oran, ty = 500 - 1024 * oran;
const yer = (x, y) => [Math.round(tx + x * oran), Math.round(ty + y * oran)];
const [sapX, sapY] = yer(541, 449), [dipX, dipY] = yer(600, 1776), [ayakX, ayakY] = yer(1660, 1776);
const dugum = (x, y, renk) => `<circle cx="${x}" cy="${y}" r="10" stroke="${renk}"/>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none"><defs>${gecisler}<clipPath id="koza"><path d="${birlesik(koza)}"/></clipPath><radialGradient id="isik"><stop stop-color="#2f87ff" stop-opacity=".42"/><stop offset="1" stop-color="#2f87ff" stop-opacity="0"/></radialGradient><filter id="bulanik" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="60"/></filter></defs><rect width="${W}" height="${H}" fill="#0b1322"/><path d="${izgara.join("")}" stroke="#18243b"/><ellipse cx="840" cy="520" rx="640" ry="520" fill="url(#isik)"/><g stroke-width="4" stroke-linejoin="round"><path stroke="#36507c" d="M${ayakX} ${ayakY}V868L${ayakX + 32} 900H1370L1410 860M${ayakX - 44} ${ayakY}V880L${ayakX + 8} 932H1450M${sapX - 24} 0V84L${sapX - 88} 148H330L290 188V320"/><path stroke="#46b8ff" d="M860 0V62L820 102H${sapX + 44}L${sapX} 146V${sapY - 10}M${dipX} ${dipY + 10}V874L${dipX + 28} 902H822L860 940V1000"/></g><g transform="translate(${tx} ${ty}) scale(${oran})"><path d="${birlesik(parcalar)}" fill="#2f87ff" opacity=".55" filter="url(#bulanik)"/>${logo}</g><g fill="#0b1322" stroke-width="5">${dugum(1417, 853, "#36507c")}${dugum(1460, 932, "#36507c")}${dugum(290, 330, "#36507c")}${dugum(sapX, sapY - 10, "#dcefff")}${dugum(dipX, dipY + 14, "#46b8ff")}</g></svg>\n`;
fs.writeFileSync(new URL("../public/projeler/koza-kampus/kapak.svg", import.meta.url), svg);
console.log((svg.length / 1024).toFixed(1) + " KB");
