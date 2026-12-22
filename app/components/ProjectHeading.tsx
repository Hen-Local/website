import { useTranslations } from "next-intl";
import type { ProjectId } from "../../i18n/routing";

export default function ProjectHeading({ project }: { project: ProjectId }) {
  const t = useTranslations("catalog");
  return <>
    <div className="project-brand">
      <span className="project-icon" aria-hidden="true" />
      <strong>{t(`${project}.name`)}</strong>
    </div>
    <h1 className="hero-title" id="product-title">
      {t(`${project}.headline`)}<br /><em>{t(`${project}.highlight`)}</em>
    </h1>
  </>;
}
