import localFont from "next/font/local";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { content, profile, type Locale } from "@/data/profile";
import { gallery } from "@/data/projects";
import { base, pathFor } from "@/lib/paths";
import "@/app/globals.css";

const arabic = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-400-normal.woff2",
      weight: "400",
    },
    {
      path: "../node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-600-normal.woff2",
      weight: "600",
    },
    {
      path: "../node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-700-normal.woff2",
      weight: "700",
    },
  ],
  variable: "--plex",
  display: "swap",
  adjustFontFallback: false,
});
const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--inter",
  display: "swap",
});
export const viewport: Viewport = { themeColor: "#0B1220", colorScheme: "dark" };
const origin = process.env.SITE_ORIGIN?.replace(/\/$/, "");
export function pageMetadata(lang: Locale, catalog = false): Metadata {
  const title = `${catalog ? gallery.all[lang] : content.title[lang]} | ${(profile.displayName ?? content.brand)[lang]}`;
  const description = catalog ? content.catalogMeta[lang] : content.meta[lang];
  const url = (locale: Locale) => `${origin || ""}${pathFor(locale, catalog)}`;
  return {
    title,
    description,
    icons: { icon: { url: base + "/mark.svg", type: "image/svg+xml" } },
    alternates: origin
      ? {
          canonical: url(lang),
          languages: { ar: url("ar"), en: url("en"), "x-default": url("ar") },
        }
      : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      locale: lang === "ar" ? "ar_SA" : "en_US",
      ...(origin ? { url: url(lang), images: [origin + base + "/images/chemistry-1536.webp"] } : {}),
    },
  };
}
export function Document({ lang, children }: { lang: Locale; children: ReactNode }) {
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={`${arabic.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
