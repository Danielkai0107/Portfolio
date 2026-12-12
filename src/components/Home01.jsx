import React from "react";
import { site as siteData } from "../data/site";

// The first screen stays in English in both languages: name, title, intro and links.
const Home01 = () => {
  const site = siteData;
  return (
    <article className="home01 panel" id="top" lang="en">
      <ul className="img_box_group" aria-hidden="true">
        <li>
          <div className="box mt-6 img-1"></div>
          <div className="box img-2"></div>
        </li>
        <li>
          <div className="box img-3"></div>
          <div className="box img-4"></div>
        </li>
        <li>
          <div className="box mt-9 img-5"></div>
        </li>
        <li>
          <div className="box img-6"></div>
        </li>
        <li>
          <div className="box mt-6 img-7"></div>
        </li>
        <li>
          <div className="box img-8"></div>
        </li>
        <li>
          <div className="box mt-9 img-9"></div>
        </li>
        <li>
          <div className="box img-10"></div>
          <div className="box img-11"></div>
        </li>
        <li>
          <div className="box mt-6 img-12"></div>
          <div className="box img-1"></div>
        </li>
      </ul>
      <section className="home01_title">
        <ul>
          <li>
            <span></span>
            <p>{site.name}</p>
          </li>
          <li>
            <h1>{site.role}</h1>
          </li>
          <li>
            <p>{site.intro}</p>
          </li>
          <li className="home01_links">
            <a href="#work" onClick={(e) => scrollToId(e, "work")}>
              See the work
            </a>
            <a href="#contact" onClick={(e) => scrollToId(e, "contact")}>
              Get in touch
            </a>
          </li>
        </ul>
      </section>
      <figure className="icon--scroll">
        <span className="border"></span>
        <span className="dot"></span>
      </figure>
    </article>
  );
};

// The router uses the URL hash, so in-page links scroll by hand.
function scrollToId(event, id) {
  event.preventDefault();
  const target = document.getElementById(id);
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default Home01;
