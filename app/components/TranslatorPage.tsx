"use client";

/* eslint-disable @next/next/no-img-element -- local static brand assets do not need runtime optimization */

import { useState } from "react";
import { useLocale, useMessages, useTranslations } from "next-intl";
import { localizedHref } from "../../i18n/routing";
import type { Messages } from "../../i18n/messages";
import { events } from "../data/events";
import ProjectCarousel from "./ProjectCarousel";
import WorkflowDiagram from "./WorkflowDiagram";
import SpotIllustration from "./SpotIllustration";
import { SiteHeader, SiteFooter } from "./SiteNavigation";

const previews = [
  { id: "interface", width: 1360, height: 848 },
  { id: "multi", width: 1360, height: 848 },
  { id: "settings", width: 1680, height: 1136 },
] as const;

const sceneIllustrations = ["scene-keynote", "scene-workshop", "scene-forum", "scene-hybrid"] as const;

const navHrefs = ["#how-it-works", "#projects", "#why-local", "#use-cases"] as const;

export default function TranslatorPage() {
  const locale = useLocale();
  const t = useTranslations("translator");
  const umbrella = useTranslations("umbrella");
  const common = useTranslations("common");
  const product = useTranslations("catalog.translator");
  const eventT = useTranslations("events");
  const translatorMessages = useMessages().translator;
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [preview, setPreview] = useState<typeof previews[number]["id"]>("interface");
  const captions = `/projects/translator-captions-${locale}.webp`;
  const contactHref = localizedHref(locale, "contact");
  function messageKeys<Key extends "nav" | "localValues" | "useCases" | "faqs">(key: Key) {
    return Object.keys(translatorMessages[key]) as Array<keyof Messages["translator"][Key] & string>;
  }
  const nav = messageKeys("nav").map((index) => t(`nav.${index}`));
  const localValues = messageKeys("localValues").map((index) => [t(`localValues.${index}.0`), t(`localValues.${index}.1`)] as const);
  const useCases = messageKeys("useCases").map((index) => [t(`useCases.${index}.0`), t(`useCases.${index}.1`)] as const);
  const faqs = messageKeys("faqs").map((index) => [t(`faqs.${index}.0`), t(`faqs.${index}.1`)] as const);
  const projects = events.map((event) => ({ ...event, name: eventT(`${event.id}.name`), detail: eventT(`${event.id}.detail`), scale: eventT(`${event.id}.scale`), imageAlt: eventT(`${event.id}.imageAlt`) }));

  return (
    <>
    <SiteHeader page="translator" />
    <main id="top" data-locale={locale} data-project="translator">
      <section className="hero" id="product" aria-labelledby="product-title">
        <div className="hero-copy">
          <div className="translator-brand">
            <img src="/projects/translator-icon.png" width="48" height="48" alt="" />
            <strong>{product("name")}</strong>
            <span>1.3.0</span>
          </div>
          <h1 className="hero-title" id="product-title">{t("hero.0")}<br /><em>{t("hero.1")}</em></h1>
          <p className="hero-lede">{t("lede")}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={contactHref}>{common("contactAction")} <span aria-hidden="true">→</span></a>
            <a className="button button-light" href="#captions">{t("seeCaptions")} <span aria-hidden="true">↓</span></a>
          </div>
          <p className="requirements">
            {common("macRequirements")}<br />
            {common("availability")} <a href={contactHref + "#mac-installer"}>{common("installerLink")}</a>
          </p>
        </div>

        <div className="translator-preview" role="group" aria-label={t("previewLabel")}>
          <div className="preview-frame" aria-live="polite">
            {previews.map(({ id, width, height }) => {
              const src = `/projects/translator-${id}-${locale}.webp`;
              return <a key={id} href={src} hidden={preview !== id}>
                <img src={src} width={width} height={height} alt={t(`previews.${id}.alt`)}
                  loading={id === "interface" ? "eager" : "lazy"} />
              </a>;
            })}
          </div>
          <div className="preview-choices">
            {previews.map(({ id }) => <button key={id} type="button"
              aria-pressed={preview === id} onClick={() => setPreview(id)}>
              {t(`previews.${id}.title`)}
            </button>)}
          </div>
        </div>
      </section>

      <nav className="translator-sections" aria-label={product("name")}>
        {nav.map((label, i) => <a key={label} href={navHrefs[i]}>{label}</a>)}
      </nav>
      <section className="workflow-section" id="how-it-works" aria-labelledby="workflow-title">
        <div className="workflow-intro">
          <h2 id="workflow-title">{t("nav.0")}</h2>
        </div>
        <WorkflowDiagram locale={locale} labels={{ diagramLabel: t("diagramLabel") }} />
      </section>

      <section className="translator-architecture" id="captions">
        <div><h2 className="section-title">{umbrella("technical")}</h2><p className="hero-lede">{umbrella("technicalCopy")}</p></div>
        <figure><a href={captions}><img src={captions} width="1760" height="852" alt={umbrella("translatorShot")} loading="lazy" /></a></figure>
      </section>
      <ProjectCarousel projects={projects} />

      <section className="privacy-section" id="why-local">
        <div className="privacy-heading"><h2>{t("nav.2")}</h2></div>
        <p className="privacy-summary">{t("privacyCopy")}</p>
        <div className="local-value-list">{localValues.map(([title, copy], index) => <div key={title}><span>0{index + 1}</span><p><strong>{title}</strong>{copy}</p></div>)}</div>
        <SpotIllustration name="privacy-local" className="privacy-illustration" />
      </section>

      <section className="use-cases-section" id="use-cases">
        <div className="use-cases-heading">
          <h2>{t("nav.3")}</h2>
        </div>
        <div className="use-case-grid">
          {useCases.map(([title, copy], index) => <article key={title}>
            <h3>{title}</h3>
            <SpotIllustration name={sceneIllustrations[index]} className="use-case-illustration" />
            <p>{copy}</p>
          </article>)}
        </div>
      </section>

      <section className="faq-section" id="faq">
        <div className="faq-heading"><h2>{t("faqTitle")}</h2></div>
        <div className="faq-list">{faqs.map(([question, answer], index) => <article className={activeFaq === index ? "is-active" : ""} key={question}>
          <button type="button" aria-expanded={activeFaq === index} aria-controls={`faq-answer-${index}`} onClick={() => setActiveFaq((current) => current === index ? null : index)}><span>0{index + 1}</span>{question}<b aria-hidden="true">＋</b></button>
          <div className="faq-answer" id={`faq-answer-${index}`} aria-hidden={activeFaq !== index}><div className="faq-answer-content">
            <p>{answer}</p>
            {index === 3 && <figure className="faq-hardware"><SpotIllustration name="hardware-connections" alt={t("hardwareAlt")} /></figure>}
          </div></div>
        </article>)}</div>
      </section>

      <section className="access-section">
        <div><h2>{t("inquiryTitle")}</h2><p>{t("inquiryIntro")}</p></div>
        <div className="access-actions">
          <a className="button button-primary" href={contactHref}>{common("contactAction")} <span aria-hidden="true">→</span></a>
        </div>
      </section>

    </main>
    <SiteFooter />
    </>
  );
}
