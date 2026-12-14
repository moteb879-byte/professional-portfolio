"use client";

import Image from "next/image";
import {
  ArrowRight,
  Box,
  CheckCheck,
  ChevronDown,
  CircleDashed,
  ExternalLink,
  Globe,
  Hammer,
  LayoutGrid,
  ListFilter,
  SearchX,
  X,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { content, type Locale } from "@/data/profile";
import { categories, gallery, projects, stages, type Project, type Stage } from "@/data/projects";
import { base, pathFor } from "@/lib/paths";
import { setFilters, useLocation } from "./location";
import { Language } from "./navigation";

type Props = { lang: Locale; catalog: boolean };
type Item = { lang: Locale; project: Project };

const statusIcons = {
  published: Globe,
  completed: CheckCheck,
  prototype: Box,
  development: Hammer,
  unverified: CircleDashed,
};
function Status({ status, lang }: { status: Stage; lang: Locale }) {
  const Icon = statusIcons[status];
  return (
    <span className={`badge ${status}`}>
      <Icon size={14} />
      {stages[status][lang]}
    </span>
  );
}

function Artwork({ project: { image }, lang }: Item) {
  if (!image) return null;
  const src = base + image.path;
  return (
    <div className={`art relative overflow-hidden ${image.illustration ? "illustration" : ""}`}>
      {image.illustration && <span className="art-bg" style={{ backgroundImage: `url("${src}")` }} />}
      <Image src={src} alt={image.alt[lang]} width={504} height={376} />
      {image.illustration && <span className="art-caption">{gallery.art[lang]}</span>}
    </div>
  );
}
function LiveLink({ project, lang }: Item) {
  return (
    project.demo && (
      <a
        className="inline-flex items-center gap-1.5 live-link"
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
      >
        {gallery.demo[lang]}
        <ExternalLink size={15} />
        <span className="sr-only">
          {" "}
          {project.title[lang]} ({gallery.newTab[lang]})
        </span>
      </a>
    )
  );
}
function ProjectCard({ project, lang, catalog }: Item & Props) {
  const Title = catalog ? "h2" : "h3";
  return (
    <article className="project-card flex flex-col min-w-0" data-project={project.id}>
      <Artwork project={project} lang={lang} />
      <div className="card-body flex grow flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Title className="project-title">
            <bdi>{project.title[lang]}</bdi>
          </Title>
          <Status status={project.status} lang={lang} />
        </div>
        <p>{project.purpose[lang]}</p>
        <div className="card-actions mt-auto flex flex-wrap items-center justify-between gap-2">
          <button
            className="inline-flex items-center gap-2"
            aria-haspopup="dialog"
            onClick={() => setFilters({ project: project.id })}
          >
            {gallery.details[lang]}
            <span className="sr-only"> {project.title[lang]}</span>
            <ArrowRight className="forward" size={17} />
          </button>
          <LiveLink project={project} lang={lang} />
        </div>
      </div>
    </article>
  );
}

function ProjectDialog({ project, lang, catalog }: Item & Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const returnTarget = document.querySelector<HTMLButtonElement>(`[data-project="${project.id}"] button`);
    dialog.showModal();
    return () => {
      dialog.close();
      returnTarget?.focus();
    };
  }, [project.id]);
  const close = () => setFilters({ project: "" });
  return (
    <dialog
      ref={ref}
      aria-labelledby="detail-name"
      aria-describedby="detail-text"
      onCancel={close}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="dialog-inner">
        <div className="flex items-center justify-between dialog-tools">
          <button className="icon-button" onClick={close} aria-label={content.close[lang]}>
            <X size={22} />
          </button>
          <Language lang={lang} catalog={catalog} compact />
        </div>
        <Artwork lang={lang} project={project} />
        <div className="dialog-body">
          <div className="flex items-center gap-3 flex-wrap">
            <Status status={project.status} lang={lang} />
            <span className="text-sm text-muted">{categories[project.category][lang]}</span>
          </div>
          <h2 id="detail-name">
            <bdi>{project.title[lang]}</bdi>
          </h2>
          <p id="detail-text">
            {project.purpose[lang]} {project.description[lang]}
          </p>
          <p className="mt-4 text-muted">{project.evidence[lang]}</p>
          {project.technologies?.length ? (
            <p dir="ltr" className="mt-3">
              {project.technologies.join(" · ")}
            </p>
          ) : null}
          {project.demo || project.repository ? (
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <LiveLink lang={lang} project={project} />
              {project.repository && <a href={project.repository}>{gallery.source[lang]}</a>}
            </div>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}

export function Gallery({ lang, catalog }: Props) {
  const query = new URLSearchParams(useLocation().split("#")[0]);
  const category = catalog && Object.hasOwn(categories, query.get("type") || "") ? query.get("type") : "";
  const stage = catalog && Object.hasOwn(stages, query.get("status") || "") ? query.get("status") : "";
  const results = projects.filter((p) =>
    catalog ? (!category || p.category === category) && (!stage || p.status === stage) : p.featured,
  );
  const current = results.find((p) => p.id === query.get("project"));
  const Heading = catalog ? "h1" : "h2";
  return (
    <section
      className={catalog ? "catalog projects" : "projects"}
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="wrap">
        <div className="section-head flex items-center justify-between gap-3">
          <Heading id="projects-title" className="section-title">
            <LayoutGrid />
            {(catalog ? gallery.all : gallery.featured)[lang]}
          </Heading>
          <a className="text-link flex items-center gap-2" href={pathFor(lang, !catalog)}>
            {(catalog ? gallery.back : gallery.view)[lang]}
            <ArrowRight className={catalog ? "back-arrow" : "forward"} size={19} />
          </a>
        </div>
        {catalog && (
          <div className="filters flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label={gallery.type[lang]}>
              {["", ...Object.keys(categories)].map((key) => (
                <button key={key} aria-pressed={category === key} onClick={() => setFilters({ type: key })}>
                  {key ? categories[key as keyof typeof categories][lang] : gallery.anyType[lang]}
                </button>
              ))}
            </div>
            <label className="status-picker flex items-center relative">
              <ListFilter size={17} />
              <select
                aria-label={gallery.stage[lang]}
                value={stage || ""}
                onChange={(e) => setFilters({ status: e.target.value })}
              >
                <option value="">{gallery.anyStage[lang]}</option>
                {Object.entries(stages).map(([id, text]) => (
                  <option key={id} value={id}>
                    {text[lang]}
                  </option>
                ))}
              </select>
              <ChevronDown size={17} />
            </label>
            <span className="sr-only" role="status">
              {gallery.results[lang]} {results.length}
            </span>
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 min-[60rem]:grid-cols-3 min-[75rem]:grid-cols-4 gap-5">
          {results.map((project) => (
            <ProjectCard lang={lang} catalog={catalog} project={project} key={project.id} />
          ))}
        </div>
        {!results.length && (
          <div className="empty flex flex-col items-center gap-5">
            <SearchX size={38} />
            <p>{gallery.empty[lang]}</p>
            <button className="btn primary" onClick={() => setFilters({ type: "", status: "" })}>
              {gallery.reset[lang]}
            </button>
          </div>
        )}
        {current && <ProjectDialog lang={lang} catalog={catalog} project={current} />}
      </div>
    </section>
  );
}
