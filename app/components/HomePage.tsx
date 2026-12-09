"use client";

/* eslint-disable @next/next/no-img-element -- event artwork is served by the static site */
import { useLocale, useTranslations } from "next-intl";
import { localizedHref } from "../../i18n/routing";
import { organizationUrl, projects } from "../data/projects";
import { events } from "../data/events";
import { SiteHeader, SiteFooter, ExternalArrow } from "./SiteNavigation";
import SpotIllustration from "./SpotIllustration";
import WorkflowDiagram from "./WorkflowDiagram";

export default function HomePage() {
  const locale = useLocale();
  const t = useTranslations("umbrella");
  const product = useTranslations("catalog");
  const event = useTranslations("events");
  const translator = useTranslations("translator");
  return <>
    <SiteHeader page="home" />
    <main data-locale={locale}>
      <section className="hero sketch-hero">
        <div className="hero-copy">
          <p className="eyebrow-row"><span className="pill"><i />{t("eyebrow")}</span></p>
          <h1 className="hero-title">{t("headlineFirst")}<br /><em>{t("headlineSecond")}{locale === "en" && " "}{t("headlineAccent")}</em></h1>
          <p className="hero-lede">{t("intro")}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">{t("explore")} <span aria-hidden="true">↓</span></a>
            <a className="button button-light" href={organizationUrl}>GitHub <ExternalArrow /></a>
          </div>
        </div>
        <SpotIllustration name="consultation-planning" className="hero-sketch" loading="eager" />
      </section>

      <section id="projects" className="project-catalog" aria-labelledby="catalog-title">
        <h2 className="section-title" id="catalog-title">{t("ourProjects")}</h2>
        <article className="catalog-flagship" data-project="live-translator">
          <div>
            <p className="story-label">{t("flagship")}</p>
            <h3>{product("live-translator.name")}</h3>
            <p className="hero-lede">{product("live-translator.teaser")}</p>
            <a className="project-link" href={localizedHref(locale, "live-translator")}>{product("live-translator.explore")} <span aria-hidden="true">→</span></a>
          </div>
          <div className="flagship-art">
            <WorkflowDiagram locale={locale} labels={{ diagramLabel: translator("diagramLabel") }} />
            <div className="caption-example">
              <span className="story-label">{t("liveLabel")}</span>
              <span lang="zh-CN">让语言不再成为沟通的障碍。</span>
              <span lang="en">Breaking down language barriers.</span>
            </div>
          </div>
        </article>
        <div className="core-projects">
          {(["player", "meeting-agent"] as const).map((id) => <article key={id} data-project={id}>
            <div>
              <h3>{product(`${id}.name`)}</h3>
              <p className="hero-lede">{product(`${id}.teaser`)}</p>
              <a className="project-link" href={localizedHref(locale, id)}>{product(`${id}.explore`)} <span aria-hidden="true">→</span></a>
            </div>
            <SpotIllustration name={projects[id].illustration} className="project-sketch" />
          </article>)}
        </div>
        <p className="requirements">{t("concepts")}</p>
      </section>

      <section className="field-section" aria-labelledby="field-title">
        <div>
          <h2 className="section-title" id="field-title">{t("fieldTitle")}</h2>
          <p className="hero-lede">{t("fieldCopy")}</p>
          <a className="project-link" href={localizedHref(locale, "live-translator", "", "#projects")}>{t("moreEvents")} <span aria-hidden="true">→</span></a>
        </div>
        {events.filter(({ artwork }) => artwork.startsWith("gosim-")).map((item) => <a className="field-event" key={item.id} href={item.website}>
          <img src={item.image} alt="" width="420" height="200" loading="lazy" />
          <span>{event(`${item.id}.name`)} <ExternalArrow /></span>
        </a>)}
      </section>

      <section id="about" className="philosophy">
        <div><p className="story-label">{t("about")}</p><h2 className="section-title">{t("philosophy")}</h2></div>
        <div><p className="hero-lede">{t("aboutCopy")}</p><strong>{t("values")}</strong></div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
