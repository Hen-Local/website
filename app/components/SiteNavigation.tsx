"use client";

/* eslint-disable @next/next/no-img-element -- the brand mark is a local static asset */
import { useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { localizedHref, projectIds, type Page } from "../../i18n/routing";
import { organizationUrl } from "../data/projects";
import LanguageSwitcher from "./LanguageSwitcher";

export function Brand({ footer = false }: { footer?: boolean }) {
  const locale = useLocale();
  const t = useTranslations("common");
  return <a href={localizedHref(locale)} className={footer ? "brand footer-brand" : "brand"}>
    <span className="brand-mark"><img src="/logo-mark.png" alt="" width="36" height="36" /></span>
    <span className="brand-copy"><strong>{t("brandName")}</strong></span>
  </a>;
}

export function ExternalArrow() {
  return <span className="external-arrow" aria-hidden="true">↗</span>;
}

export function SiteHeader({ page }: { page: Page }) {
  const locale = useLocale();
  const t = useTranslations("umbrella");
  const product = useTranslations("catalog");
  const menu = useRef<HTMLDetailsElement>(null);
  const openedByHover = useRef(false);
  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (menu.current?.open && event.target instanceof Node && !menu.current.contains(event.target)) menu.current.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || !menu.current?.open) return;
      if (menu.current.contains(document.activeElement)) menu.current.querySelector("summary")?.focus();
      menu.current.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  const about = localizedHref(locale, "home", "", "#about");
  return <header className="site-header catalog-header">
      <Brand />
      <nav className="catalog-nav" aria-label={t("navigation")}>
        <details className="project-menu" ref={menu}
          onPointerEnter={(event) => {
            if (event.pointerType !== "mouse" || event.currentTarget.open) return;
            openedByHover.current = true;
            event.currentTarget.open = true;
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse" && openedByHover.current && !event.currentTarget.querySelector("a:focus")) {
              event.currentTarget.open = false;
            }
          }}
          onToggle={(event) => {
            if (!event.currentTarget.open) openedByHover.current = false;
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
          }}>
          <summary onClick={(event) => {
            // Let a click keep a hover-open menu available until explicitly dismissed.
            if (event.detail > 0 && menu.current?.open && openedByHover.current) event.preventDefault();
            openedByHover.current = false;
          }}>{t("projects")} <span aria-hidden="true" className="chevron" /></summary>
          <div className="project-menu-list">
            {projectIds.map((id) => <a key={id} data-project={id} href={localizedHref(locale, id)} aria-current={page === id ? "page" : undefined}>
              {product(`${id}.name`)}
            </a>)}
            <a className="mobile-menu-link" href={about} onClick={() => { if (menu.current) menu.current.open = false; }}>{t("about")}</a>
            <a className="mobile-menu-link" href={organizationUrl}>GitHub <ExternalArrow /></a>
          </div>
        </details>
        <a className="wide-nav-link" href={about}>{t("about")}</a>
        <a className="wide-nav-link" href={organizationUrl}>GitHub <ExternalArrow /></a>
      </nav>
      <div className="header-actions"><LanguageSwitcher page={page} /></div>
  </header>;
}

export function SiteFooter() {
  const locale = useLocale();
  const t = useTranslations("catalog");
  return <footer className="catalog-footer"><Brand footer />
    <div>{projectIds.map((id) => <a key={id} href={localizedHref(locale, id)}>{t(`${id}.name`)}</a>)}</div>
    <a href={organizationUrl}>GitHub <ExternalArrow /></a>
  </footer>;
}
