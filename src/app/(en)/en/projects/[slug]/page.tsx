import type { Metadata } from "next";
import { ProjeSayfasi } from "@/components/proje-sayfasi";
import { projeleriOku } from "@/lib/projeler";
import { projeBilgisi } from "@/lib/seo";

type Ozellik = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projeleriOku().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Ozellik): Promise<Metadata> {
  const { slug } = await params;
  const proje = projeleriOku().find((p) => p.slug === slug);
  return proje ? projeBilgisi("en", proje) : {};
}

export default async function Page({ params }: Ozellik) {
  return <ProjeSayfasi dil="en" slug={(await params).slug} />;
}
