"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/data/profile";
import { pathFor } from "@/lib/paths";

// A portable export has no known hostname. React hoists the links into the head
// once the browser provides one. With SITE_ORIGIN the server emits them directly.
const subscribe = () => () => {};
export function Alternates({ lang, catalog }: { lang: Locale; catalog: boolean }) {
  const origin = useSyncExternalStore(
    subscribe,
    () => location.origin,
    () => "",
  );
  if (!origin) return null;
  return (
    <>
      <link rel="canonical" href={origin + pathFor(lang, catalog)} />
      <link rel="alternate" hrefLang="ar" href={origin + pathFor("ar", catalog)} />
      <link rel="alternate" hrefLang="en" href={origin + pathFor("en", catalog)} />
      <link rel="alternate" hrefLang="x-default" href={origin + pathFor("ar", catalog)} />
    </>
  );
}
