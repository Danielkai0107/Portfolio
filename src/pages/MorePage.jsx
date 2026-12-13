import React, { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { gallery as galleryData, site as siteData } from "../data/site";
import { useLang } from "../i18n";
import LangSwitch from "../components/LangSwitch";
import Contact from "../components/Contact";

const base = `${process.env.PUBLIC_URL}/images/more/`;

// A light page for the shorter projects: a title, then the boards as they are.
const MorePage = () => {
  const { slug } = useParams();
  const { t, tr, path } = useLang();
  const gallery = tr(galleryData);
  const site = tr(siteData);
  const index = gallery.findIndex((item) => item.slug === slug);
  const data = gallery[index];

  // A new page starts at the top. A language switch does not.
  useEffect(() => {
    // "instant": the stylesheet asks for smooth scrolling, which would slide up from the old spot.
    window.scrollTo({ top: 0, behavior: "instant" });
    document.body.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  useEffect(() => {
    if (data) document.title = `${data.name} — ${data.type} | ${site.name}`;
    return () => {
      document.title = site.seo.title;
    };
  }, [data, site]);

  if (!data) return <Navigate to={path("/")} replace />;

  const prev = gallery[(index - 1 + gallery.length) % gallery.length];
  const next = gallery[(index + 1) % gallery.length];

  return (
    <article className="case more">
      <nav className="case_nav" aria-label="Project navigation">
        <Link className="round_btn round_btn--home" to={path("/")} aria-label={t("Home")}>
          <span />
        </Link>
        <div className="case_nav_side">
          <LangSwitch />
          <Link
            className="round_btn round_btn--prev"
            to={path(`/more/${prev.slug}`)}
            aria-label={`Previous project: ${prev.name}`}
          >
            <span />
          </Link>
          <Link
            className="round_btn round_btn--next"
            to={path(`/more/${next.slug}`)}
            aria-label={`Next project: ${next.name}`}
          >
            <span />
          </Link>
        </div>
      </nav>

      <header className="case_head">
        <p className="eyebrow">{data.type}</p>
        <h1>{data.name}</h1>
      </header>

      <div className="more_images">
        {data.images.map((group, i) => (
          <figure key={group[0]}>
            {group.map((src) => (
              <img
                key={src}
                src={base + src}
                alt={`${data.name}, ${data.type}`}
                loading={i === 0 ? "eager" : "lazy"}
              />
            ))}
          </figure>
        ))}
      </div>

      <Link className="case_next" to={path(`/more/${next.slug}`)}>
        <p className="eyebrow">{t("Next project")}</p>
        <h2>{next.name}</h2>
        <p>{next.type}</p>
        <span className="round_btn round_btn--next" aria-hidden="true">
          <span />
        </span>
      </Link>

      <Contact />
    </article>
  );
};

export default MorePage;
