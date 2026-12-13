import React, { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import Home01 from "../components/Home01";
import Media from "../components/Media";
import Contact from "../components/Contact";
import useReveal from "../components/useReveal";
import useHomePlace, { rememberPlace } from "../components/useHomePlace";
import { cases as caseData, gallery as galleryData, site as siteData } from "../data/site";
import { useLang } from "../i18n";
import LangSwitch from "../components/LangSwitch";
import SideNav from "../components/SideNav";

const moreBase = `${process.env.PUBLIC_URL}/images/more/`;

const pad = (n) => String(n).padStart(2, "0");

const Home = () => {
  const { lang, t, tr, path } = useLang();
  const site = tr(siteData);
  const cases = tr(caseData);
  const gallery = tr(galleryData);

  useReveal(`home-${lang}`);
  // Back from an inner page: return to the card that was opened.
  useHomePlace();

  useEffect(() => {
    document.title = site.seo.title;
  }, [site]);

  // The blocks of this page, for the small table of contents on the right.
  const blocks = useMemo(
    () => [
      { id: "top", label: t("Intro"), text: siteData.role },
      { id: "work", label: t("Selected work"), text: site.workTitle },
      ...cases.map((item) => ({
        id: `work-${item.slug}`,
        label: item.name,
        text: item.claim,
        sub: true,
      })),
      { id: "more", label: t("More work"), text: site.moreTitle },
      { id: "approach", label: t("How I work"), text: site.approachTitle },
      { id: "contact", label: t("Contact"), text: site.contactLine },
    ],
    [t, site, cases]
  );

  return (
    <main className="site" onClickCapture={rememberPlace}>
      <LangSwitch className="lang_switch--top" />
      <SideNav items={blocks} />
      <Home01 />

      <section className="work" id="work">
        <header className="section_head reveal">
          <p className="eyebrow">{t("Selected work")}</p>
          <h2>{site.workTitle}</h2>
        </header>

        <ul className="work_list">
          {cases.map((item, i) => (
            <li key={item.slug} className="reveal" id={`work-${item.slug}`}>
              <Link className="work_card" to={path(`/work/${item.slug}`)}>
                <Media media={item.cover} eager={i === 0} />
                <div className="work_card_body">
                  <div className="work_card_name">
                    <span>{pad(i + 1)}</span>
                    <h3>{item.name}</h3>
                  </div>
                  <p className="work_card_line">{item.claim}</p>
                  <div className="work_card_end">
                    <ul className="tags">
                      {item.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <span className="round_btn round_btn--next" aria-hidden="true">
                      <span />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="more_work" id="more">
        <header className="section_head reveal">
          <p className="eyebrow">{t("More work")}</p>
          <h2>{site.moreTitle}</h2>
        </header>
        {["Web", "App"].map((group) => (
          <div className="more_group" key={group}>
            <p className="eyebrow reveal">{t(`${group} design`)}</p>
            <ul className={`more_list more_list--${group.toLowerCase()}`}>
              {gallery
                .filter((item) => item.group === group)
                .map((item) => (
                  <li key={item.slug} className="reveal">
                    <Link className="more_card" to={path(`/more/${item.slug}`)}>
                      <figure>
                        <img
                          src={moreBase + item.cover}
                          alt={`${item.name}, ${item.type}`}
                          loading="lazy"
                        />
                      </figure>
                      <div className="more_card_body">
                        <h3>{item.name}</h3>
                        <span>{item.type}</span>
                      </div>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="approach" id="approach">
        <header className="section_head reveal">
          <p className="eyebrow">{t("How I work")}</p>
          <h2>{site.approachTitle}</h2>
        </header>
        <ol className="approach_list">
          {site.principles.map((item, i) => (
            <li key={i} className="reveal">
              <span>{pad(i + 1)}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Contact />
    </main>
  );
};

export default Home;
