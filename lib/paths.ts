import type { Locale } from "@/data/profile";

export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const pathFor = (lang: Locale, catalog = false) => `${base}/${lang}/${catalog ? "projects/" : ""}`;
export const opposite = (lang: Locale): Locale => (lang === "ar" ? "en" : "ar");
export type Route = { params: Promise<{ lang: string }> };
