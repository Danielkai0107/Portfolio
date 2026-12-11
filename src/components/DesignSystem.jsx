import React from "react";
import Media from "./Media";

/*
  The design system of a project, shown as its parts:
  a few counts on top, then one card per part (type, color, buttons, forms…).
  Each card is a board from the Figma library with a short note on the rule behind it.
*/
const DesignSystem = ({ data }) => {
  const { stats = [], parts = [], media } = data;
  return (
    <div className="ds">
      {stats.length > 0 && (
        <ul className="ds_stats">
          {stats.map((item) => (
            <li key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      )}

      {parts.length > 0 && (
        <ul className="ds_parts">
          {parts.map((part) => (
            <li key={part.src} className={part.wide ? "is-wide" : ""}>
              <Media media={{ kind: "screen", src: part.src, alt: part.alt }} />
              <div className="ds_note">
                <span>{part.label}</span>
                <div>
                  <strong>{part.title}</strong>
                  <p>{part.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {parts.length === 0 && <Media media={media} />}
    </div>
  );
};

export default DesignSystem;
