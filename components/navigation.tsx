"use client";

import Image from "next/image";
import { ArrowUp, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { content, nav, profile, sections, type Locale, type Section } from "@/data/profile";
import { base, opposite, pathFor } from "@/lib/paths";
import { useLocation } from "./location";

type Props = { lang: Locale; catalog: boolean };
function Brand({ lang, catalog }: Props) {
  return (
    <a
      className="brand flex items-center"
      href={catalog ? pathFor(lang) : "#home"}
      aria-label={`${(profile.displayName ?? content.brand)[lang]} · ${nav.home[lang]}`}
    >
      <Image src={base + "/mark.svg"} width={58} height={40} alt="" />
      <span>{(profile.displayName ?? content.brand)[lang]}</span>
    </a>
  );
}
export function Language({
  lang,
  catalog,
  compact = false,
  active,
}: Props & { compact?: boolean; active?: Section }) {
  const location = useLocation();
  const other = opposite(lang);
  const suffix =
    active && !catalog && !location.includes("#") && active !== "home" ? location + "#" + active : location;
  const names = { ar: "العربية", en: "EN" };
  const link = (
    <a
      href={pathFor(other, catalog) + suffix}
      lang={other}
      hrefLang={other}
      aria-label={other === "ar" ? "العربية" : compact ? "English" : "EN · English"}
      className="language-link"
    >
      {other === "ar" || !compact ? names[other] : "English"}
    </a>
  );
  if (compact) return link;
  const selected = <span aria-current="true">{names[lang]}</span>;
  return (
    <div className="switch flex items-center" dir="ltr" role="group" aria-label={content.language[lang]}>
      {lang === "en" ? selected : link}
      {lang === "ar" ? selected : link}
    </div>
  );
}

export function Navigation({ lang, catalog }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<Section>(catalog ? "projects" : "home");
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const location = useLocation();
  useEffect(() => {
    if (catalog) return;
    const update = () => {
      const hash = window.location.hash.slice(1);
      const chosen = document.getElementById(hash);
      const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      if (
        chosen &&
        sections.includes(hash as Section) &&
        Math.abs(chosen.getBoundingClientRect().top - (header.current?.offsetHeight ?? 0)) < 50
      ) {
        setActive(hash as Section);
      } else if (atEnd) {
        setActive(
          chosen && chosen.getBoundingClientRect().top > 0 && sections.includes(hash as Section)
            ? (hash as Section)
            : "contact",
        );
      } else {
        const current = sections.filter(
          (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 140,
        );
        current.sort(
          (a, b) =>
            (document.getElementById(b)?.offsetTop ?? 0) - (document.getElementById(a)?.offsetTop ?? 0),
        );
        setActive(current[0] || "home");
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
    };
  }, [catalog]);

  useEffect(() => {
    if (!open) return;
    function dismiss(e: Event) {
      if (e.target instanceof Node && !header.current?.contains(e.target)) setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    const wide = matchMedia("(min-width: 960px)");
    const reset = () => setOpen(false);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    wide.addEventListener("change", reset);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
      wide.removeEventListener("change", reset);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="wrap nav-inner flex items-center">
        <button
          ref={trigger}
          className="menu-button icon-button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={(open ? content.close : content.menu)[lang]}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="site-nav" className={open ? "is-open" : ""} aria-label={content.navigation[lang]}>
          {sections.map((id) => (
            <a
              key={id}
              href={
                catalog
                  ? id === "projects"
                    ? location.split("#")[0] + "#projects"
                    : pathFor(lang) + "#" + id
                  : "#" + id
              }
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {nav[id][lang]}
            </a>
          ))}
        </nav>
        <div className="ms-auto flex items-center nav-end" onClick={() => setOpen(false)}>
          <Language lang={lang} catalog={catalog} active={active} />
          <Brand lang={lang} catalog={catalog} />
        </div>
      </div>
    </header>
  );
}

export function Footer({ lang, catalog }: Props) {
  return (
    <footer>
      <div className="wrap flex items-center flex-wrap gap-6">
        <Brand lang={lang} catalog={catalog} />
        <a href={catalog ? pathFor(lang) : pathFor(lang, true)}>
          {(catalog ? nav.home : nav.projects)[lang]}
        </a>
        <Language lang={lang} catalog={catalog} compact />
        <a className="ms-auto inline-flex items-center gap-2" href="#top">
          {content.back[lang]} <ArrowUp size={17} />
        </a>
      </div>
    </footer>
  );
}
