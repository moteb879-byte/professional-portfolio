import { readLocale } from "@/lib/locale";
import { Portfolio } from "@/components/portfolio";
import { pageMetadata } from "@/components/document";
import type { Route } from "@/lib/paths";

export async function generateMetadata({ params }: Route) {
  return pageMetadata(await readLocale(params), true);
}
export default async function Projects({ params }: Route) {
  return <Portfolio lang={await readLocale(params)} catalog />;
}
