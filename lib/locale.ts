import { notFound } from "next/navigation";
import type { Locale } from "@/data/profile";
import type { Route } from "./paths";

export async function readLocale(params: Route["params"]): Promise<Locale> {
  const { lang } = await params;
  if (lang !== "ar" && lang !== "en") notFound();
  return lang;
}
