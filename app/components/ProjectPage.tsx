"use client";

/* eslint-disable @next/next/no-img-element -- the screenshots are local static assets */
import { useLocale, useTranslations } from "next-intl";
import { localizedHref, type ProjectId } from "../../i18n/routing";
import { projects } from "../data/projects";
import { SiteFooter, SiteHeader } from "./SiteNavigation";
import ProjectHeading from "./ProjectHeading";
import SpotIllustration from "./SpotIllustration";
import Icon from "./Icon";

const screenshots = {
  player: [
    { file: "watch.webp", width: 1600, height: 1011, caption: "preview" },
    { file: "audio.webp", width: 797, height: 781, caption: "secondPreview" },
  ],
  "meeting-agent": [
    { file: "forum-subtitles.webp", width: 1500, height: 844, caption: "preview" },
    { file: "forum-console.webp", width: 1400, height: 760, caption: "secondPreview" },
  ],
} as const;

export default function ProjectPage({ project }: { project: Exclude<ProjectId, "translator"> }) {
  const locale = useLocale();
  const t = useTranslations("catalog");
  const common = useTranslations("umbrella");
  const links = projects[project];
  return <>
    <SiteHeader page={project} />
    <main data-locale={locale} data-project={project}>
      <section className="hero sketch-hero" aria-labelledby="product-title">
        <div className="hero-copy">
          <ProjectHeading project={project} />
          <p className="hero-lede">{t(`${project}.description`)}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={links.getStarted}>{t(`${project}.action`)} <Icon name="external" /></a>
            <a className="button button-light" href={links.repository}>{common("repository")} <Icon name="external" /></a>
          </div>
          <p className="requirements">{t(`${project}.requirements`)}</p>
        </div>
        <SpotIllustration name={links.illustration} className="hero-sketch" loading="eager" />
      </section>
      <section className="project-features">
        <h2 className="section-title">{common("features")}</h2>
        <dl>{([1, 2, 3] as const).map((i) => <div key={i}>
          <dt>{t(`${project}.feature${i}`)}</dt>
          <dd>{t(`${project}.detail${i}`)}</dd>
        </div>)}</dl>
      </section>
      <section className="project-gallery">
        <h2 className="section-title">{common("screenshots")}</h2>
        <div>{screenshots[project].map(({ file, width, height, caption }) => <figure key={file}>
          <a href={`/projects/${file}`}><img src={`/projects/${file}`} alt={t(`${project}.${caption}`)} width={width} height={height} loading="lazy" /></a>
          <figcaption>{t(`${project}.${caption}`)}</figcaption>
        </figure>)}</div>
        <a className="back-to-projects" href={localizedHref(locale, "home", "", "#projects")}><Icon name="left" /> {common("ourProjects")}</a>
      </section>
    </main>
    <SiteFooter />
  </>;
}
