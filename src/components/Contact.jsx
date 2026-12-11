import React from "react";
import { site as siteData } from "../data/site";
import { useLang } from "../i18n";
import LangSwitch from "./LangSwitch";

const Contact = () => {
  const { t, tr } = useLang();
  const site = tr(siteData);
  return (
    <footer className="contact" id="contact">
      <p className="eyebrow">{t("Contact")}</p>
      <h2>{t("Let’s talk.")}</h2>
      <p className="contact_text">{site.contactLine}</p>
      <a className="contact_btn" href={`mailto:${site.email}`}>
        {site.email}
      </a>
      <p className="contact_copy">
        &copy; {new Date().getFullYear()} {site.name}
        <LangSwitch />
      </p>
    </footer>
  );
};

export default Contact;
