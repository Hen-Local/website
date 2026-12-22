"use client";

/* eslint-disable @next/next/no-img-element -- event artwork is served by the static site */
import { useLocale, useTranslations } from "next-intl";
import { localizedHref, projectIds } from "../../i18n/routing";
import { organizationUrl, projects } from "../data/projects";
import { featuredEvents } from "../data/events";
import { SiteHeader, SiteFooter } from "./SiteNavigation";
import SpotIllustration from "./SpotIllustration";
import WorkflowDiagram from "./WorkflowDiagram";
import Icon from "./Icon";

export default function HomePage() {
  const locale = useLocale();
  const t = useTranslations("umbrella");
  const product = useTranslations("catalog");
  const event = useTranslations("events");
  const translator = useTranslations("translator");
  return <>
    <SiteHeader page="home" />
    <main data-locale={locale}>
      <section className="hero sketch-hero home-hero">
        <div className="hero-copy">
          <p className="eyebrow-row"><span className="pill"><i />{t("eyebrow")}</span></p>
          <h1 className="hero-title">{t("headlineFirst")}<br /><em>{t("headlineSecond")}{locale === "en" && " "}{t("headlineAccent")}</em></h1>
          <p className="hero-lede">{t("intro")}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={localizedHref(locale, "translator")}>{t("checkOutTranslator")} <Icon name="right" /></a>
            <a className="button button-light" href={organizationUrl}>GitHub <Icon name="external" /></a>
          </div>
        </div>
        <SpotIllustration name="consultation-planning" className="hero-sketch" loading="eager" />
      </section>

      <section id="projects" className="project-catalog" aria-labelledby="catalog-title">
        <h2 className="section-title" id="catalog-title">{t("ourProjects")}</h2>
        <div className="catalog-grid">
          {projectIds.map((id) => {
            const flagship = id === "translator";
            return <a key={id} className={flagship ? "catalog-card catalog-flagship" : "catalog-card"}
              data-project={id} href={localizedHref(locale, id)} aria-labelledby={`explore-${id}`}>
              <div>
                {flagship && <p className="story-label">{t("flagship")}</p>}
                <h3>{product(`${id}.name`)}</h3>
                <p className="hero-lede">{product(`${id}.teaser`)}</p>
                <span className="catalog-action" id={`explore-${id}`}>
                  {product(`${id}.explore`)} <span className="catalog-arrow"><Icon name="right" /></span>
                </span>
              </div>
              {flagship ? <div className="flagship-art">
                <WorkflowDiagram locale={locale} labels={{ diagramLabel: translator("diagramLabel") }} />
                <div className="caption-example">
                  <span className="story-label">{t("liveLabel")}</span>
                  <span lang="zh-CN">让语言不再成为沟通的障碍。</span>
                  <span lang="en">Breaking down language barriers.</span>
                </div>
              </div> : <SpotIllustration name={projects[id].illustration} className="project-sketch" />}
            </a>;
          })}
        </div>
        <p className="requirements">{t("concepts")}</p>
      </section>

      <section className="field-section" aria-labelledby="field-title">
        <div>
          <h2 className="section-title" id="field-title">{t("fieldTitle")}</h2>
          <p className="hero-lede">{t("fieldCopy")}</p>
          <a className="project-link" href={localizedHref(locale, "translator", "", "#projects")}>{t("moreEvents")} <Icon name="right" /></a>
        </div>
        <div className="field-events">
          {featuredEvents.map((item) => <a className="field-event" key={item.id} href={item.website}
            style={{ flexGrow: item.width / item.height }}>
            <img src={item.image} alt="" width={item.width} height={item.height} loading="lazy" />
            <span>{event(`${item.id}.name`)} <Icon name="external" /></span>
          </a>)}
        </div>
      </section>

      <section id="about" className="philosophy">
        <div><p className="story-label">{t("about")}</p><h2 className="section-title">{t("philosophy")}</h2></div>
        <div><p className="hero-lede">{t("aboutCopy")}</p><strong>{t("values")}</strong></div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
