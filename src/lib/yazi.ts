import localFont from "next/font/local";

const baslik = localFont({
  src: "../fonts/outfit-tr.woff2",
  weight: "400 700",
  variable: "--yazi-baslik",
  display: "swap",
});

const govde = localFont({
  src: "../fonts/plus-jakarta-sans-tr.woff2",
  weight: "400 700",
  variable: "--yazi-govde",
  display: "swap",
});

const teknik = localFont({
  src: "../fonts/jetbrains-mono-tr.woff2",
  weight: "400 500",
  variable: "--yazi-teknik",
  display: "swap",
  adjustFontFallback: false,
});

export const yaziTipleri = `${baslik.variable} ${govde.variable} ${teknik.variable}`;
