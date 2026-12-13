import { useLayoutEffect } from "react";

// Coming back to the home page.
// The body is the scroller here, so the browser does not put the page back by itself:
// the home page used to open wherever the inner page had been scrolled to.
// When a card on the home page is clicked, remember which card it was and where it sat
// in the window. Back on the home page, put the same card in the same spot.
// With nothing remembered, the home page opens at the top.

let saved = null;

const bare = (pathname) => pathname.replace(/^\/zh(?=\/|$)/, "") || "/";

const scrollBy = (shift) => {
  window.scrollBy({ top: shift, behavior: "instant" });
  document.body.scrollBy({ top: shift, behavior: "instant" });
};

const toTop = () => {
  window.scrollTo({ top: 0, behavior: "instant" });
  document.body.scrollTo({ top: 0, behavior: "instant" });
};

// Put on the home page's root as onClickCapture.
export const rememberPlace = (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
  const link = event.target.closest ? event.target.closest("a[href]") : null;
  if (!link || link.target === "_blank" || link.origin !== window.location.origin) return;
  const key = bare(link.pathname);
  // Links to a spot on this page (#work) do not leave it.
  if (key === bare(window.location.pathname)) return;
  saved = { key, top: link.getBoundingClientRect().top };
};

const restore = (place) => {
  const link = Array.from(document.querySelectorAll(".site a[href]")).find(
    (a) => a.origin === window.location.origin && bare(a.pathname) === place.key
  );
  if (!link) return false;
  const shift = link.getBoundingClientRect().top - place.top;
  if (Math.abs(shift) >= 1) scrollBy(shift);
  return true;
};

const useHomePlace = () => {
  useLayoutEffect(() => {
    const place = saved;
    if (!place || !restore(place)) {
      saved = null;
      toTop();
      return undefined;
    }
    // Images above the card are still loading and change the page height for a moment.
    // Each time the page changes size, put the card back; stop after a few seconds,
    // or as soon as the reader moves the page.
    // The place is forgotten only then, so a development double-mount still finds it.
    const done = () => {
      if (saved === place) saved = null;
    };
    const again = () => restore(place);
    const page = document.querySelector(".site");
    const watcher = "ResizeObserver" in window && page ? new ResizeObserver(again) : null;
    if (watcher) watcher.observe(page);
    const frame = window.requestAnimationFrame(again);
    const timers = [100, 400, 1000, 2000].map((ms) => window.setTimeout(again, ms));
    let end = 0;
    const cancel = () => {
      if (watcher) watcher.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
      window.cancelAnimationFrame(frame);
      window.clearTimeout(end);
    };
    const stop = () => {
      cancel();
      done();
    };
    end = window.setTimeout(stop, 4000);
    const events = ["wheel", "touchstart", "keydown", "mousedown"];
    events.forEach((name) => window.addEventListener(name, stop, { passive: true, once: true }));
    return () => {
      cancel();
      events.forEach((name) => window.removeEventListener(name, stop));
    };
  }, []);
};

export default useHomePlace;
