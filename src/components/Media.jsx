import React from "react";
import { useLang } from "../i18n";

const base = `${process.env.PUBLIC_URL}/images/work/`;

/*
  One place that draws every case visual.
  kind: "screen"    – one desktop screen on a soft panel
        "phones"    – a row of phone screens on a soft panel
        "compare"   – two screens side by side, each with a label
        "annotated" – a screen with numbered pins and a note for each pin
        "wall"      – a big board of many screens that pans slowly
        "pairs"     – a before / after table in plain text
        "board"     – a finished presentation board, shown as is

  Pictures stay a calm size on the page. They do not open at full size:
  the screens belong to the clients.
*/
const Media = ({ media, eager = false }) => {
  const { t } = useLang();

  if (!media) return null;
  const { kind = "screen", src, items = [], pins = [], alt = "", caption } = media;
  const loading = eager ? "eager" : "lazy";

  const img = (file, text, extra = {}) => (
    <img
      key={file}
      src={base + file}
      alt={text}
      loading={loading}
      {...extra}
    />
  );

  let body;
  if (kind === "phones") {
    body = <div className="media_panel">{items.map((item) => img(item.src, item.alt))}</div>;
  } else if (kind === "compare") {
    body = (
      <div className="media_panel">
        {items.map((item) => (
          <div className="media_side" key={item.src}>
            <span>{item.label}</span>
            {img(item.src, item.alt)}
          </div>
        ))}
      </div>
    );
  } else if (kind === "annotated") {
    body = (
      <>
        <div className="media_panel">
          <div className="media_pinbox">
            {img(src, alt)}
            {pins.map((pin, i) => (
              <span
                className="media_pin"
                key={pin.title}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                aria-hidden="true"
              >
                {i + 1}
              </span>
            ))}
          </div>
        </div>
        <ol className="media_notes">
          {pins.map((pin, i) => (
            <li key={pin.title}>
              <span>{i + 1}</span>
              <div>
                <strong>{pin.title}</strong>
                <p>{pin.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </>
    );
  } else if (kind === "wall") {
    body = (
      <div className={`media_panel media_wall${media.wide ? " is-wide" : ""}`}>
        {img(src, alt, { style: { animationDuration: `${media.seconds || 40}s` } })}
      </div>
    );
  } else if (kind === "pairs") {
    body = (
      <div className="media_pairs">
        <div className="media_pairs_head">
          <span>{media.before || t("Before")}</span>
          <span>{media.after || t("After")}</span>
        </div>
        {media.rows.map((row) => (
          <div className="media_pairs_row" key={row[0]}>
            <p>{row[0]}</p>
            <p>{row[1]}</p>
          </div>
        ))}
      </div>
    );
  } else if (kind === "board") {
    body = img(src, alt);
  } else {
    body = <div className="media_panel">{img(src, alt)}</div>;
  }

  return (
    <figure className={`media media--${kind}${media.phone ? " is-phone" : ""}`}>
      {body}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
};

export default Media;
