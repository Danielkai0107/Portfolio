import React, { useEffect, useState } from "react";
import { useLang } from "../i18n";

// How far the page is scrolled. The body can be the scroller here, so ask all three.
const scrolled = () =>
  Math.max(window.scrollY || 0, document.documentElement.scrollTop, document.body.scrollTop);

// A round button in the bottom-right corner. It shows up once you scroll down.
const ToTop = () => {
  const [show, setShow] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    const onScroll = () => setShow(scrolled() > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => window.removeEventListener("scroll", onScroll, { capture: true });
  }, []);

  const goUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.body.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      className={`round_btn round_btn--top to_top${show ? " is-on" : ""}`}
      onClick={goUp}
      aria-label={t("Back to top")}
      tabIndex={show ? 0 : -1}
    >
      <span />
    </button>
  );
};

export default ToTop;
