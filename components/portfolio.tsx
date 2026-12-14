import {
  ArrowRight,
  Atom,
  BookOpen,
  BriefcaseBusiness,
  CodeXml,
  Cpu,
  FlaskConical,
  GraduationCap,
  Languages,
  Mail,
  MessagesSquare,
  Microscope,
  Palette,
  UserRound,
  ExternalLink,
} from "lucide-react";
import { content, experiences, nav, profile, skills, type Locale } from "@/data/profile";
import { base } from "@/lib/paths";
import { Footer, Navigation } from "./navigation";
import { Alternates } from "./alternates";
import { Gallery } from "./gallery";

type Props = { lang: Locale };

function Hero({ lang }: Props) {
  const icons = [FlaskConical, CodeXml, Cpu];
  return (
    <section id="home" className="hero relative overflow-hidden" aria-labelledby="greeting">
      <div className="hero-photo" aria-hidden="true">
        {/* Pre-sized static files let mobile browsers select a smaller WebP. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          fetchPriority="high"
          width={1536}
          height={1024}
          src={base + "/images/chemistry-1080.webp"}
          srcSet={[828, 1080, 1536].map((w) => `${base}/images/chemistry-${w}.webp ${w}w`).join(", ")}
          sizes="(max-width: 759px) 100vw, 57vw"
        />
      </div>
      <svg className="waves" viewBox="0 0 800 400" preserveAspectRatio="none" aria-hidden="true" fill="none">
        <defs>
          <linearGradient id="line">
            <stop stopColor="#00bfae" stopOpacity="0" />
            <stop offset=".54" stopColor="#14dacd" />
            <stop offset="1" stopColor="#05b9df" stopOpacity="0" />
          </linearGradient>
        </defs>
        {Array.from({ length: 22 }, (_, n) => (
          <path
            key={n}
            d={`M0 ${350 - n * 5} C270 ${230 + n * 2} 355 ${470 - n * 3} 800 ${345 + n * 3}`}
            stroke="url(#line)"
            strokeWidth=".65"
            opacity={0.55 - n * 0.021}
          />
        ))}
      </svg>
      <svg
        className="molecule"
        viewBox="0 0 256 170"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        aria-hidden="true"
      >
        <path d="m2 84 38-22 38 22 38-22V18l38-22m-76 88v44l38 22 38-22V84l-38-22m38 22 38-22 38 22m-38-22V18m-38 110 38 22m-152-88V18L10 0" />
        {[
          [40, 62],
          [78, 84],
          [116, 62],
          [116, 18],
          [154, 84],
          [154, 128],
          [192, 62],
          [230, 84],
          [116, 150],
        ].map(([cx, cy]) => (
          <circle key={cx + "-" + cy} cx={cx} cy={cy} r="4" fill="currentColor" />
        ))}
      </svg>
      <div className="wrap hero-inner relative">
        <div className="hero-intro">
          <p className="hello flex items-center gap-3">{content.hello[lang]}</p>
          <h1 id="greeting">{(profile.displayName ?? content.role)[lang]}</h1>
          <p className="lead">
            {profile.displayName && content.role[lang] + " · "}
            {content.lead[lang]}
          </p>
          <ul className="focus-list flex flex-wrap gap-2.5">
            {content.focus.map((s, i) => {
              const Icon = icons[i];
              return (
                <li key={s.en} className="inline-flex items-center gap-2">
                  <Icon size={19} />
                  {s[lang]}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="hero-actions flex items-center gap-4">
          <a className="btn primary" href="#projects">
            {content.browse[lang]}
            <ArrowRight className="forward" size={20} />
          </a>
          <a className="btn secondary" href="#about">
            <UserRound size={19} />
            {content.about[lang]}
          </a>
        </div>
      </div>
    </section>
  );
}
function About({ lang }: Props) {
  return (
    <section id="about" className="panel about" aria-labelledby="about-title">
      <h2 className="section-title" id="about-title">
        <UserRound />
        {content.about[lang]}
      </h2>
      <p>{content.bio[lang]}</p>
      <p>{content.goal[lang]}</p>
      <Atom size={105} strokeWidth={1} aria-hidden="true" />
    </section>
  );
}
function Skills({ lang }: Props) {
  const icons = [FlaskConical, Microscope, MessagesSquare, Palette, CodeXml, Languages];
  return (
    <section id="skills" className="panel" aria-labelledby="skills-title">
      <h2 className="section-title" id="skills-title">
        <GraduationCap />
        {content.skills[lang]}
      </h2>
      <ul className="grid sm:grid-cols-2 gap-4">
        {skills.map((s, i) => {
          const Icon = icons[i];
          return (
            <li key={s.title.en} className="skill flex gap-3">
              <Icon className="shrink-0" size={22} />
              <div>
                <h3>{s.title[lang]}</h3>
                <span>{s.context[lang]}</span>
                <p>{s.detail[lang]}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
function Experience({ lang }: Props) {
  return (
    <section className="panel" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title" className="section-title">
        <BriefcaseBusiness />
        {content.experience[lang]}
      </h2>
      <ol className="timeline">
        {experiences.map((e, i) => (
          <li key={e.title.en}>
            <div className="timeline-icon">{i ? <CodeXml /> : <BookOpen />}</div>
            <h3>{e.title[lang]}</h3>
            <p className="place">{e.place[lang]}</p>
            <p>{e.body[lang]}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
function Contact({ lang }: Props) {
  return (
    <section className="panel contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="section-title">
        <Mail />
        {nav.contact[lang]}
      </h2>
      {profile.contacts.length ? (
        profile.contacts.map(({ label, href }) => (
          <a
            key={href}
            href={href.startsWith("/") ? base + href : href}
            className="text-link flex items-center gap-2"
          >
            {label[lang]}
            <ExternalLink size={16} />
          </a>
        ))
      ) : (
        <p>{content.unavailable[lang]}</p>
      )}
    </section>
  );
}
export function Portfolio({ lang, catalog = false }: Props & { catalog?: boolean }) {
  return (
    <div id="top" className="min-h-screen flex flex-col">
      {!process.env.SITE_ORIGIN && <Alternates lang={lang} catalog={catalog} />}
      <a href="#main" className="skip">
        {content.skip[lang]}
      </a>
      <Navigation lang={lang} catalog={catalog} />
      <main id="main" tabIndex={-1} className="grow">
        {!catalog && <Hero lang={lang} />}
        <Gallery lang={lang} catalog={catalog} />
        {!catalog && (
          <div className="wrap profile-grid grid gap-5">
            <About lang={lang} />
            <Skills lang={lang} />
            <Experience lang={lang} />
            <Contact lang={lang} />
          </div>
        )}
      </main>
      <Footer lang={lang} catalog={catalog} />
    </div>
  );
}
