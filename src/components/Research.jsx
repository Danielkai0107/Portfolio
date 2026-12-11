import React from "react";

// Research findings: a few big numbers, one insight, and a ranked list with bars.
const Research = ({ data }) => {
  const { stats = [], insight, ranking } = data;
  return (
    <div className="research">
      <ul className="research_stats">
        {stats.map((item) => (
          <li key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      {insight && <p className="research_insight">{insight}</p>}

      {ranking && (
        <div className="research_rank">
          <h4>{ranking.title}</h4>
          <ol>
            {ranking.items.map((item) => (
              <li key={item.label}>
                <span className="research_tag">{item.tag}</span>
                <div className="research_bar">
                  <div className="research_bar_text">
                    <strong>{item.label}</strong>
                    <span>{item.value}%</span>
                  </div>
                  <div className="research_bar_track">
                    <i style={{ width: `${item.value}%` }} />
                  </div>
                </div>
              </li>
            ))}
          </ol>
          {ranking.note && <p>{ranking.note}</p>}
        </div>
      )}
    </div>
  );
};

export default Research;
