import type { Metadata } from "next";
import { getMessages } from "./messages";
import { defaultLocale, localizedHref, type Locale, type Page } from "./routing";

export function pageMetadata(locale: Locale, page: Page = "home"): Metadata {
  const { seo, common, catalog } = getMessages(locale);
  const entry = page === "home" || page === "contact" ? seo[page] : catalog[page];
  const { title, description } = entry;
  const isTranslator = page === "translator" || page === "contact";
  const preview = isTranslator ? {
    url: `https://henlocal.com/projects/translator-interface-${locale}.webp`,
    width: 1360,
    height: 848,
    alt: getMessages(locale).translator.previews.interface.alt,
  } : undefined;
  const defaultUrl = page === "home" ? "/" : page === "contact" ? "/contact/" : localizedHref(defaultLocale, page);
  return {
    metadataBase: new URL("https://henlocal.com"),
    title,
    description,
    applicationName: page === "home" ? common.brandName : catalog[page === "contact" ? "translator" : page].name,
    alternates: {
      canonical: localizedHref(locale, page),
      languages: { "zh-CN": localizedHref("zh", page), en: localizedHref("en", page), "x-default": defaultUrl },
    },
    openGraph: {
      type: "website",
      url: localizedHref(locale, page),
      locale: locale === "zh" ? "zh_CN" : "en_US",
      alternateLocale: locale === "zh" ? "en_US" : "zh_CN",
      siteName: common.brandName,
      images: preview ? [preview] : undefined,
      title,
      description,
    },
    twitter: preview
      ? { card: "summary_large_image", title, description, images: [preview] }
      : { card: "summary", title, description },
  };
}
