import React from "react";
import { useLang } from "../i18n";

// A small text button. It shows the language you can switch to.
const LangSwitch = ({ className = "" }) => {
  const { lang, setLang } = useLang();
  const next = lang === "zh" ? "en" : "zh";
  return (
    <button
      type="button"
      className={`lang_switch ${className}`.trim()}
      onClick={() => setLang(next)}
      lang={next === "zh" ? "zh-Hant" : "en"}
      aria-label={next === "zh" ? "切換到中文" : "Switch to English"}
    >
      {next === "zh" ? "中文" : "EN"}
    </button>
  );
};

export default LangSwitch;
