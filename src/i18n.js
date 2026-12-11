import React, {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import zh from "./data/zh.json";

// Two languages. English is the source; Chinese is a lookup table
// (src/data/zh.json) keyed by the English text. A missing entry
// simply stays in English.

// Labels that live in the components, not in src/data/site.js.
const ui = {
  "See the work": "看作品",
  "Get in touch": "聯絡我",
  "Selected work": "精選作品",
  "More work": "更多作品",
  "Web design": "網頁設計",
  "App design": "App 設計",
  "How I work": "我的工作方式",
  Contact: "聯絡",
  "Let’s talk.": "聊聊吧",
  "The problem": "問題",
  Research: "研究",
  Structure: "架構",
  "User flow": "使用流程",
  "Design decisions": "設計決策",
  Screens: "畫面",
  "Trade-offs": "取捨",
  Decision: "決策",
  "What it gave": "換到什麼",
  "What it cost": "付出什麼",
  "How I softened it": "怎麼補回來",
  Gain: "換到",
  Cost: "代價",
  Fix: "補救",
  "Design system": "設計系統",
  "Next case": "下一個案例",
  "Next project": "下一個作品",
  Before: "之前",
  After: "之後",
  Home: "首頁",
  "Back to top": "回到頂部",
  Intro: "開場",
  "On this page": "本頁目錄",
  Scope: "規模",
  "Full-size image. Click or press Escape to close.": "原尺寸圖片。點一下或按 Esc 關閉。",
};

const table = { ...zh, ...ui };

// Values under these keys are never text for people.
const SKIP = new Set(["src", "slug", "kind", "group", "email"]);
const isFile = (value) => /\.(jpe?g|png|svg|gif|webp)$/i.test(value);

// A case can override single words: zh.json may hold "@<slug>": { ... }.
const translate = (value, key, words = table) => {
  if (typeof value === "string") {
    return SKIP.has(key) || isFile(value) ? value : words[value] || value;
  }
  if (Array.isArray(value)) return value.map((item) => translate(item, key, words));
  if (value && typeof value === "object") {
    const own = value.slug && zh[`@${value.slug}`];
    const scoped = own ? { ...words, ...own } : words;
    const out = {};
    Object.keys(value).forEach((k) => {
      out[k] = translate(value[k], k, scoped);
    });
    return out;
  }
  return value;
};

const cache = new WeakMap();

const LangContext = createContext({
  lang: "en",
  setLang: () => {},
  t: (text) => text,
  tr: (data) => data,
  path: (to) => to,
});

const STORE = "site-lang";

// Keeping your place when the language changes.
// Chinese and English text have different heights, so the same scroll
// offset would land somewhere else. Instead, remember which block sits
// under the top of the window, and how far into it you are.
const BLOCKS = ".site > *, .case > *, .case_decisions > .decision";
const LINE = 120;

const markPlace = () => {
  let found = null;
  document.querySelectorAll(BLOCKS).forEach((el, index) => {
    const box = el.getBoundingClientRect();
    if (box.height > 0 && box.top <= LINE && box.bottom > LINE) {
      found = { index, part: (LINE - box.top) / box.height };
    }
  });
  return found;
};

const restorePlace = (place) => {
  const el = document.querySelectorAll(BLOCKS)[place.index];
  if (!el) return;
  const box = el.getBoundingClientRect();
  const shift = box.top + place.part * box.height - LINE;
  if (Math.abs(shift) < 1) return;
  window.scrollBy({ top: shift, behavior: "instant" });
  document.body.scrollBy({ top: shift, behavior: "instant" });
};

// Chinese pages live under /zh, so each language has its own address
// (search engines read them as two pages that point at each other).
const ZH = /^\/zh(?=\/|$)/;
const bare = (pathname) => pathname.replace(ZH, "") || "/";
const withLang = (path, lang) => (lang === "zh" ? (path === "/" ? "/zh" : `/zh${path}`) : path);

export const LangProvider = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const lang = ZH.test(location.pathname) ? "zh" : "en";
  const place = useRef(null);

  const setLang = useCallback(
    (next) => {
      place.current = markPlace();
      const target = withLang(bare(location.pathname), next);
      navigate(`${target}${location.search}${location.hash}`, { replace: true });
      try {
        window.localStorage.setItem(STORE, next);
      } catch (e) {
        // Private mode: the choice just will not be remembered.
      }
    },
    [location, navigate]
  );

  // The stylesheet reads this to loosen the letter spacing for Chinese.
  // Set it before the browser paints, then put the reader back where they were.
  useLayoutEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    const saved = place.current;
    place.current = null;
    if (!saved) return undefined;
    restorePlace(saved);
    // Once more after layout settles (fonts, wrapped lines).
    const frame = window.requestAnimationFrame(() => restorePlace(saved));
    return () => window.cancelAnimationFrame(frame);
  }, [lang]);

  const value = useMemo(() => {
    const zhOn = lang === "zh";
    return {
      lang,
      setLang,
      // A link inside the site, in the current language: path("/work/qport").
      path: (to) => withLang(to, lang),
      // One string.
      t: (text) => (zhOn ? table[text] || text : text),
      // A whole piece of content from src/data/site.js.
      tr: (data) => {
        if (!zhOn || !data || typeof data !== "object") return data;
        if (!cache.has(data)) cache.set(data, translate(data));
        return cache.get(data);
      },
    };
  }, [lang, setLang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

export const useLang = () => useContext(LangContext);
