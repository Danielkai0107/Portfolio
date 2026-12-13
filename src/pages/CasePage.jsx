import React, { useEffect, useMemo } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { cases as caseData, site as siteData } from "../data/site";
import { useLang } from "../i18n";
import LangSwitch from "../components/LangSwitch";
import SideNav from "../components/SideNav";
import Media from "../components/Media";
import Flow from "../components/Flow";
import IaMap from "../components/IaMap";
import Research from "../components/Research";
import DesignSystem from "../components/DesignSystem";
import Contact from "../components/Contact";
import useReveal from "../components/useReveal";

const pad = (n) => String(n).padStart(2, "0");

// Left: a small label and a title. Right: the reasoning.
const BlockHead = ({ label, title, text = [] }) => (
  <div className="decision_text">
    <div className="decision_head">
      <span className="decision_no">{label}</span>
      <h3>{title}</h3>
    </div>
    <div className="decision_why">
      {text.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </div>
  </div>
);

const CasePage = () => {
  const { slug } = useParams();
  const { lang, t, tr, path } = useLang();
  const cases = tr(caseData);
  const site = tr(siteData);
  const index = cases.findIndex((item) => item.slug === slug);
  const data = cases[index];

  useReveal(`${slug}-${lang}`);

  // A new page starts at the top. A language switch does not.
  useEffect(() => {
    // "instant": the stylesheet asks for smooth scrolling, which would slide up from the old spot.
    window.scrollTo({ top: 0, behavior: "instant" });
    document.body.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  useEffect(() => {
    if (data) document.title = `${data.name} — ${site.seo.caseLabel} | ${site.name}`;
    return () => {
      document.title = site.seo.title;
    };
  }, [data, site]);

  // The blocks of this case, for the small table of contents on the right.
  const blocks = useMemo(() => {
    if (!data) return [];
    return [
      { id: "top", label: data.name, text: data.claim },
      { id: "problem", label: t("The problem") },
      data.research && { id: "research", label: t("Research"), text: data.research.title },
      data.ia && { id: "structure", label: t("Structure"), text: data.ia.title },
      ...(data.flows || []).map((flow, i) => ({
        id: `flow-${i + 1}`,
        label: t("User flow"),
        text: flow.title,
      })),
      ...data.decisions.map((item, i) => ({
        id: `decision-${i + 1}`,
        label: `${t("Decision")} ${pad(i + 1)}`,
        text: item.title,
        sub: true,
      })),
      data.walls && { id: "screens", label: t("Screens"), text: data.walls.title },
      data.tradeoffs && { id: "tradeoffs", label: t("Trade-offs"), text: data.tradeoffs.title },
      data.system && { id: "system", label: t("Design system"), text: data.system.title },
      { id: "scope", label: t("Scope") },
      { id: "contact", label: t("Contact"), text: site.contactLine },
    ].filter(Boolean);
  }, [data, site, t]);

  if (!data) return <Navigate to={path("/")} replace />;

  const prev = cases[(index - 1 + cases.length) % cases.length];
  const next = cases[(index + 1) % cases.length];

  return (
    <article className="case">
      <SideNav items={blocks} />
      <nav className="case_nav" aria-label="Case navigation">
        <Link className="round_btn round_btn--home" to={path("/")} aria-label={t("Home")}>
          <span />
        </Link>
        <div className="case_nav_side">
          <LangSwitch />
          <Link
            className="round_btn round_btn--prev"
            to={path(`/work/${prev.slug}`)}
            aria-label={`Previous case: ${prev.name}`}
          >
            <span />
          </Link>
          <Link
            className="round_btn round_btn--next"
            to={path(`/work/${next.slug}`)}
            aria-label={`Next case: ${next.name}`}
          >
            <span />
          </Link>
        </div>
      </nav>

      <header className="case_head" id="top">
        <p className="eyebrow">
          {data.name} &middot; {data.year}
        </p>
        <h1>{data.claim}</h1>
        <p className="case_sub">{data.sub}</p>
        <dl className="case_meta">
          {data.meta.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="case_wide">
        <Media media={data.hero} eager />
      </div>

      <section className="case_text reveal" id="problem">
        <h2>{t("The problem")}</h2>
        {data.problem.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </section>

      {data.research && (
        <section className="case_part reveal" id="research">
          <p className="eyebrow case_part_label">{t("Research")}</p>
          <BlockHead label="UX" title={data.research.title} text={data.research.text} />
          <Research data={data.research} />
        </section>
      )}

      {data.ia && (
        <section className="case_part reveal" id="structure">
          <p className="eyebrow case_part_label">{t("Structure")}</p>
          <BlockHead label="IA" title={data.ia.title} text={data.ia.text} />
          <IaMap root={data.ia.root} groups={data.ia.groups} />
        </section>
      )}

      {(data.flows || []).map((flow, i) => (
        <section className="case_part reveal" key={i} id={`flow-${i + 1}`}>
          <p className="eyebrow case_part_label">{t("User flow")}</p>
          <BlockHead label="Flow" title={flow.title} text={flow.text} />
          {flow.lanes && <Flow lanes={flow.lanes} />}
          {flow.media && <Media media={flow.media} />}
        </section>
      ))}

      <section className="case_decisions">
        <p className="eyebrow case_decisions_label">{t("Design decisions")}</p>
        {data.decisions.map((item, i) => (
          <div className="decision reveal" key={i} id={`decision-${i + 1}`}>
            <BlockHead label={pad(i + 1)} title={item.title} text={item.why} />
            <Media media={item.media} />
          </div>
        ))}
      </section>

      {data.walls && (
        <section className="case_part reveal" id="screens">
          <p className="eyebrow case_part_label">{t("Screens")}</p>
          <BlockHead label="All" title={data.walls.title} text={data.walls.text} />
          <div className={`walls walls--${data.walls.items.length > 1 ? "grid" : "one"}`}>
            {data.walls.items.map((item) => (
              <Media key={item.src} media={{ kind: "wall", ...item }} />
            ))}
          </div>
        </section>
      )}

      {data.tradeoffs && (
        <section className="case_part reveal" id="tradeoffs">
          <p className="eyebrow case_part_label">{t("Trade-offs")}</p>
          <BlockHead label="+/−" title={data.tradeoffs.title} text={data.tradeoffs.text} />
          <div className="tradeoffs" role="table">
            <div className="tradeoffs_row tradeoffs_row--head" role="row">
              {["Decision", "What it gave", "What it cost", "How I softened it"].map((h) => (
                <span role="columnheader" key={h}>
                  {t(h)}
                </span>
              ))}
            </div>
            {data.tradeoffs.rows.map((row) => (
              <div className="tradeoffs_row" role="row" key={row[0]}>
                {row.map((cell, i) => (
                  <p role="cell" key={cell} data-label={t(["Decision", "Gain", "Cost", "Fix"][i])}>
                    {cell}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>
      )}

      {data.system && (
        <section className="case_part reveal" id="system">
          <p className="eyebrow case_part_label">{t("Design system")}</p>
          <BlockHead label="DS" title={data.system.title} text={data.system.text} />
          <DesignSystem data={data.system} />
        </section>
      )}

      <section className="case_numbers reveal" id="scope" aria-label={t("Scope")}>
        {data.numbers.map((item) => (
          <div key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <Link className="case_next reveal" to={path(`/work/${next.slug}`)}>
        <p className="eyebrow">{t("Next case")}</p>
        <h2>{next.name}</h2>
        <p>{next.claim}</p>
        <span className="round_btn round_btn--next" aria-hidden="true">
          <span />
        </span>
      </Link>

      <Contact />
    </article>
  );
};

export default CasePage;
