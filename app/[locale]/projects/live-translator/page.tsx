import { notFound } from "next/navigation";
import { getMessages } from "../../../../i18n/messages";
import { pageMetadata } from "../../../../i18n/metadata";
import { isLocale, locales, localizedHref } from "../../../../i18n/routing";

type RouteProps = { params: Promise<{ locale: string }> };

export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

export async function generateMetadata({ params }: RouteProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return pageMetadata(locale, "translator");
}

// GitHub Pages serves static files. Keep existing links, including event anchors, working.
export default async function Page({ params }: RouteProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const href = localizedHref(locale, "translator");
  return <>
    <script id="translator-redirect" dangerouslySetInnerHTML={{
      __html: `location.replace(${JSON.stringify(href)} + location.search + location.hash);`,
    }} />
    <a href={href}>{getMessages(locale).catalog.translator.name}</a>
  </>;
}
