import React from "react";

// The product's structure as a simple tree: one root, a few groups, their pages.
const IaMap = ({ root, groups }) => {
  return (
    <div className="ia">
      <div className="ia_root">{root}</div>
      <div className="ia_groups">
        {groups.map((group) => (
          <div className="ia_group" key={group.name}>
            <h4>{group.name}</h4>
            {group.note && <p>{group.note}</p>}
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IaMap;
