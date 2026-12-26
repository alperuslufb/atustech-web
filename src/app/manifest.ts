import type { MetadataRoute } from "next";
import { sirket } from "../../content/metinler";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: sirket.marka,
    short_name: sirket.marka,
    start_url: "/",
    display: "browser",
    background_color: "#080d17",
    theme_color: "#080d17",
    icons: [192, 512].map((n) => ({ src: `/simge-${n}.png`, sizes: `${n}x${n}`, type: "image/png" })),
  };
}
