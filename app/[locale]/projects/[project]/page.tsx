import { notFound } from "next/navigation";
import { pageMetadata } from "../../../../i18n/metadata";
import { isLocale, isProject, locales, projectIds } from "../../../../i18n/routing";
import ProjectPage from "../../../components/ProjectPage";
import TranslatorPage from "../../../components/TranslatorPage";

type RouteProps = { params: Promise<{ locale: string; project: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => projectIds.map((project) => ({ locale, project })));
}

export async function generateViewport({ params }: RouteProps) {
  const { project } = await params;
  return { themeColor: project === "translator" ? "#0003FE" : "#ffffff" };
}

export async function generateMetadata({ params }: RouteProps) {
  const { locale, project } = await params;
  if (!isLocale(locale) || !isProject(project)) notFound();
  return pageMetadata(locale, project);
}

export default async function Page({ params }: RouteProps) {
  const { locale, project } = await params;
  if (!isLocale(locale) || !isProject(project)) notFound();
  return project === "translator" ? <TranslatorPage /> : <ProjectPage project={project} />;
}
