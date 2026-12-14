import { readLocale } from "@/lib/locale";
import { Portfolio } from "@/components/portfolio";
import type { Route } from "@/lib/paths";

export default async function Home({ params }: Route) {
  return <Portfolio lang={await readLocale(params)} />;
}
