import React, { useEffect, useState } from "react";
import { useLang } from "../i18n";

/*
  A quiet table of contents on the right edge of a page (home and case pages).
  It looks like a short barcode: one thin line per block.
  The line for the block you are in grows. Hover a line for a hint, click to jump.
  It stays hidden while the hero (the first block) is on screen.

  items: [{ id, label, text, sub }]
    id   – the id of the block on the page
    sub  – true for a smaller entry (a single case inside "Selected work")
*/
const SideNav = ({ items }) => {
  const [active, setActive] = useState(0);
  const { t } = useLang();

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = 0;
      items.forEach((item, i) => {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [items]);

  const jump = (id, i) => {
    // The first line means "back to the very top", above any page padding.
    if (i === 0) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      document.body.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      className={`side_nav${active === 0 ? " is-off" : ""}`}
      aria-label={t("On this page")}
      aria-hidden={active === 0 ? "true" : undefined}
      style={{ "--n": items.length }}
    >
      <ol>
        {items.map((item, i) => (
          <li
            key={item.id}
            className={`${item.sub ? "is-sub" : ""}${i === active ? " is-active" : ""}`.trim()}
          >
            <button
              type="button"
              onClick={() => jump(item.id, i)}
              aria-label={item.label}
              aria-current={i === active ? "true" : undefined}
              tabIndex={active === 0 ? -1 : 0}
            >
              <span className="side_nav_bar" />
              <span className="side_nav_tip" aria-hidden="true">
                <strong>{item.label}</strong>
                {item.text && <span>{item.text}</span>}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default SideNav;
