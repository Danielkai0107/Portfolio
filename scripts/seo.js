// Runs after `react-scripts build`.
// The app draws every page in the browser, so on its own each address would
// arrive with the same <title> and description. This script writes one
// index.html per page (English and Chinese) with its own title, description,
// canonical link, language links and link-preview tags, plus sitemap.xml.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ORIGIN = "https://danielkai.com";
const root = path.join(__dirname, "..");
const build = path.join(root, "build");

// src/data/site.js is written for the bundler (`export const`). Read it as plain data.
const source = fs
  .readFileSync(path.join(root, "src/data/site.js"), "utf8")
  .replace(/^export const /gm, "const ");
const box = {};
vm.runInNewContext(`${source}\nresult = { site, cases, gallery };`, box);
const { site, cases, gallery } = box.result;
const zh = JSON.parse(fs.readFileSync(path.join(root, "src/data/zh.json"), "utf8"));

// Same lookup as src/i18n.js: a case may override a word under "@<slug>".
const say = (text, lang, slug) => {
  if (lang !== "zh") return text;
  const own = slug && zh[`@${slug}`];
  return (own && own[text]) || zh[text] || text;
};

const esc = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Keep descriptions to what a result page shows.
const clip = (text, lang) => {
  const max = lang === "zh" ? 80 : 158;
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${lang === "zh" ? cut : cut.slice(0, cut.lastIndexOf(" "))}…`;
};

const url = (to, lang) => ORIGIN + (lang === "zh" ? (to === "/" ? "/zh" : `/zh${to}`) : to);

const pages = [];
["en", "zh"].forEach((lang) => {
  pages.push({
    to: "/",
    lang,
    title: say(site.seo.title, lang),
    description: say(site.seo.description, lang),
    image: "/og.jpg",
    type: "website",
  });
  cases.forEach((item) => {
    const name = say(item.name, lang, item.slug);
    const claim = say(item.claim, lang, item.slug);
    const first = say(item.problem[0], lang, item.slug);
    pages.push({
      to: `/work/${item.slug}`,
      lang,
      title: `${name} — ${say(site.seo.caseLabel, lang)} | ${site.name}`,
      description: clip(lang === "zh" ? `${claim.replace(/[。！？]$/, "")}。${first}` : `${claim} ${first}`, lang),
      image: `/images/work/${item.cover.src}`,
      type: "article",
    });
  });
  gallery.forEach((item) => {
    const name = say(item.name, lang, item.slug);
    const type = say(item.type, lang, item.slug);
    pages.push({
      to: `/more/${item.slug}`,
      lang,
      title: `${name} — ${type} | ${site.name}`,
      description:
        lang === "zh"
          ? `${name}：${type}。${site.name} 的 UI/UX 設計作品。`
          : `${name}: ${type.toLowerCase()} by ${site.name}, UI/UX and product designer.`,
      image: `/images/more/${item.cover}`,
      type: "article",
    });
  });
});

const base = fs.readFileSync(path.join(build, "index.html"), "utf8");
if (!/<title>[^<]*<\/title>/.test(base) || !/<meta name="description" content="[^"]*"\s*\/?>/.test(base)) {
  throw new Error("seo.js: build/index.html has no <title> or description to replace");
}

pages.forEach((page) => {
  const here = url(page.to, page.lang);
  const tags = [
    `<link rel="canonical" href="${here}"/>`,
    `<link rel="alternate" hreflang="en" href="${url(page.to, "en")}"/>`,
    `<link rel="alternate" hreflang="zh-Hant" href="${url(page.to, "zh")}"/>`,
    `<link rel="alternate" hreflang="x-default" href="${url(page.to, "en")}"/>`,
    `<meta property="og:type" content="${page.type}"/>`,
    `<meta property="og:site_name" content="${esc(site.name)}"/>`,
    `<meta property="og:title" content="${esc(page.title)}"/>`,
    `<meta property="og:description" content="${esc(page.description)}"/>`,
    `<meta property="og:url" content="${here}"/>`,
    `<meta property="og:image" content="${ORIGIN}${page.image}"/>`,
    `<meta property="og:locale" content="${page.lang === "zh" ? "zh_TW" : "en_US"}"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
  ].join("");
  const html = base
    .replace(/<html lang="[^"]*"/, `<html lang="${page.lang === "zh" ? "zh-Hant" : "en"}"`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(page.title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      () => `<meta name="description" content="${esc(page.description)}"/>`
    )
    .replace("</head>", () => `${tags}</head>`);
  const to = page.lang === "zh" ? (page.to === "/" ? "/zh" : `/zh${page.to}`) : page.to;
  const file = path.join(build, to, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
});

// One entry per page, each naming its twin in the other language.
const today = new Date().toISOString().slice(0, 10);
const entries = pages
  .map(
    (page) => `  <url>
    <loc>${url(page.to, page.lang)}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${url(page.to, "en")}"/>
    <xhtml:link rel="alternate" hreflang="zh-Hant" href="${url(page.to, "zh")}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${url(page.to, "en")}"/>
  </url>`
  )
  .join("\n");
fs.writeFileSync(
  path.join(build, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`
);

console.log(`seo.js: wrote ${pages.length} pages and sitemap.xml`);
