import { readLocale } from "@/lib/locale";
import { Document, pageMetadata } from "@/components/document";
import { locales } from "@/data/profile";
import type { Route } from "@/lib/paths";
export { viewport } from "@/components/document";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));
export async function generateMetadata({ params }: Route) {
  return pageMetadata(await readLocale(params));
}
export default async function Layout({ params, children }: Route & { children: React.ReactNode }) {
  return <Document lang={await readLocale(params)}>{children}</Document>;
}
