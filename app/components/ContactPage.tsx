"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { localizedHref } from "../../i18n/routing";
import SpotIllustration from "./SpotIllustration";
import { SiteHeader } from "./SiteNavigation";
import macInstaller from "../data/mac-beta.json";
import { createInquiryPayload, hasSavedInquiry } from "../contact/inquiry";
import Icon from "./Icon";

const formEndpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim()
  || "https://forms.pitun.cc/api/inquiries";

export default function ContactPage() {
  const locale = useLocale();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "too-long">("idle");
  const t = useTranslations("contact");
  const common = useTranslations("common");
  const installerDetails = `v${macInstaller.version} · ${t("installerSize")}`;
  const translatorHref = localizedHref(locale, "translator");
  const confirmation = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (status === "success") confirmation.current?.focus();
  }, [status]);

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    setStatus("sending");
    try {
      const payload = createInquiryPayload(new FormData(form), locale);
      const response = await fetch(formEndpoint, {
        method: "POST",
        body: JSON.stringify(payload),
        headers: { Accept: "application/json", "Content-Type": "application/json" },
      });
      if (!await hasSavedInquiry(response)) throw new Error("Inquiry was not saved");
      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus(error instanceof RangeError ? "too-long" : "error");
    }
  }

  const statusText = status === "error" ? t("error") : status === "too-long" ? t("messageTooLong") : "";

  return (
    <>
    <SiteHeader page="contact" />
    <main className="contact-page" data-locale={locale}>
      <section className="contact-intro">
        <div>
          <a className="back-to-projects" href={translatorHref}><Icon name="left" /> {t("back")}</a>
          <h1>{status === "success" ? t("success") : t("title")}</h1>
          {status !== "success" && <p>{t("intro")}</p>}
        </div>
        <aside id="mac-installer">
          <strong>{t("replyTitle")}</strong>
          <span>{common("macRequirements")}</span>
          <span>{common("availability")}</span>
          {status !== "success" && <div className="installer-info">
            <strong>{t("installerTitle")}</strong>
            <span>{t("installerNote")}</span>
            <span>{installerDetails}</span>
          </div>}
        </aside>
      </section>

      <section className="contact-content">
        <aside className="inquiry-guide">
          <SpotIllustration name="consultation-planning" className="inquiry-illustration" />
          {status !== "success" && <p>{t("privacy")}</p>}
        </aside>

        {status === "success" ? (
          <div className="inquiry-form inquiry-confirmation">
            <p ref={confirmation} tabIndex={-1} role="status">{t("confirmation")}</p>
            <a className="button button-primary" href={macInstaller.url} aria-describedby="installer-size">
              {t("downloadInstaller")} <Icon name="down" />
            </a>
            <p id="installer-size">{t("installerTitle")} · {installerDetails}</p>
          </div>
        ) : <form className="inquiry-form" onSubmit={submitInquiry} aria-busy={status === "sending"}>
          <input className="honeypot" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
          <div className="form-grid">
            <label className="half-field"><span>{t("fields.name")} *</span><input name="name" required maxLength={120} autoComplete="name" /></label>
            <label className="half-field"><span>{t("fields.email")} *</span><input type="email" name="email" required maxLength={254} autoComplete="email" /></label>
            <label className="full-field"><span>{t("fields.organization")} *</span><input name="organization" required maxLength={180} autoComplete="organization" aria-describedby="organization-hint" /><small className="field-hint" id="organization-hint">{t("organizationHint")}</small></label>
            <label className="full-field"><span>{t("fields.message")} *</span><textarea name="message" required rows={4} maxLength={2000} placeholder={t("placeholders.message")} /></label>
          </div>
          <label className="consent-field"><input type="checkbox" name="consent" required /><span>{t("fields.consent")} *</span></label>
          <div className="submit-row"><button type="submit" disabled={status === "sending"}>{status === "sending" ? t("sending") : t("submit")}<Icon name="right" /></button>{statusText && <p role="status" className={`form-status status-${status === "too-long" ? "error" : status}`}>{statusText}</p>}</div>
        </form>}
      </section>
    </main>
    </>
  );
}
