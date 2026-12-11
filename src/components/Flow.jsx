import React, { useLayoutEffect, useRef } from "react";

const pad = (n) => String(n).padStart(2, "0");

/*
  A user flow drawn as lanes. One lane per role.
  Steps are numbered across lanes so the whole journey reads as one line.
*/
const Flow = ({ lanes }) => {
  const box = useRef(null);

  // A card that starts a new row has no card on its left.
  // Mark it, so the stylesheet can draw a shorter connector there.
  useLayoutEffect(() => {
    const mark = () => {
      if (!box.current) return;
      box.current.querySelectorAll(".flow_steps > li").forEach((li) => {
        const before = li.previousElementSibling;
        li.classList.toggle("is-wrap", Boolean(before) && before.offsetTop !== li.offsetTop);
      });
    };
    mark();
    window.addEventListener("resize", mark);
    return () => window.removeEventListener("resize", mark);
  }, [lanes]);

  let count = 0;
  return (
    <div className="flow" ref={box}>
      {lanes.map((lane) => (
        <div className="flow_lane" key={lane.who}>
          <div className="flow_who">
            <strong>{lane.who}</strong>
            <span>{lane.where}</span>
          </div>
          <ol className="flow_steps">
            {lane.steps.map((step) => {
              count += 1;
              return (
                <li key={step.title} className={step.branch ? "is-branch" : ""}>
                  <span className="flow_no">{pad(count)}</span>
                  <strong>{step.title}</strong>
                  <p>{step.note}</p>
                </li>
              );
            })}
          </ol>
          {lane.handoff && <p className="flow_handoff">{lane.handoff}</p>}
        </div>
      ))}
    </div>
  );
};

export default Flow;
