import React from "react";
import LinkData from "../data/LinkData";
import "../css/link-container.css";
import "../css/containers.css";
import LinkButton from "./LinkButton";

const LinkContainer: React.FC = () => {
  return (
    <div className="central-container link-container">
      {LinkData.map((linkGroup, index) => (
        <div
          id={`linkGroup-${linkGroup.id}`}
          className="central-container link-group-container"
        >
          <h2>{linkGroup.name}</h2>
          {linkGroup.paragraph && <p>{linkGroup.paragraph}</p>}

          <div className="central-container link-group">
            {linkGroup.links.map((link, linkIndex) => (
              <LinkButton key={linkIndex} link={link} linkIndex={linkIndex} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default LinkContainer;
